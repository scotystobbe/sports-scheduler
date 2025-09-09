import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Paragraph,
  Button,
  FAB,
  Chip,
  Searchbar,
  Menu,
  IconButton,
} from 'react-native-paper';
import { useAuth } from '../contexts/AuthContext';
import { Group } from '../types';

interface GroupsScreenProps {
  navigation: any;
}

export default function GroupsScreen({ navigation }: GroupsScreenProps) {
  const { user } = useAuth();
  const [groups, setGroups] = useState<Group[]>([]);
  const [filteredGroups, setFilteredGroups] = useState<Group[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [sortMenuVisible, setSortMenuVisible] = useState(false);
  const [sortBy, setSortBy] = useState('name');

  useEffect(() => {
    loadGroups();
  }, []);

  useEffect(() => {
    filterGroups();
  }, [searchQuery, groups, sortBy]);

  const loadGroups = async () => {
    // Mock data - in real app, this would come from API
    const mockGroups: Group[] = [
      {
        id: '1',
        name: 'East Side Ballers',
        description: 'Casual basketball group for all skill levels',
        sport: 'Basketball',
        maxPlayers: 30,
        location: 'Community Center',
        adminIds: ['1'],
        memberIds: ['1', '2', '3', '4', '5'],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Soccer Sundays',
        description: 'Sunday morning soccer games',
        sport: 'Soccer',
        maxPlayers: 22,
        location: 'Riverside Park',
        adminIds: ['1'],
        memberIds: ['1', '6', '7', '8'],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '3',
        name: 'Tennis Club',
        description: 'Competitive tennis matches',
        sport: 'Tennis',
        maxPlayers: 20,
        location: 'Tennis Courts',
        adminIds: ['2'],
        memberIds: ['2', '9', '10'],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    setGroups(mockGroups);
  };

  const filterGroups = () => {
    let filtered = groups.filter(group =>
      group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.sport.toLowerCase().includes(searchQuery.toLowerCase()) ||
      group.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Sort groups
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'sport':
          return a.sport.localeCompare(b.sport);
        case 'members':
          return b.memberIds.length - a.memberIds.length;
        case 'recent':
          return b.updatedAt.getTime() - a.updatedAt.getTime();
        default:
          return 0;
      }
    });

    setFilteredGroups(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadGroups();
    setRefreshing(false);
  };

  const renderGroup = ({ item }: { item: Group }) => (
    <Card style={styles.groupCard}>
      <Card.Content>
        <View style={styles.groupHeader}>
          <Title style={styles.groupTitle}>{item.name}</Title>
          <Chip style={styles.sportChip}>{item.sport}</Chip>
        </View>
        
        <Paragraph style={styles.groupDescription}>
          {item.description}
        </Paragraph>
        
        <View style={styles.groupDetails}>
          <Text style={styles.groupDetail}>
            👥 {item.memberIds.length}/{item.maxPlayers} members
          </Text>
          <Text style={styles.groupDetail}>
            📍 {item.location}
          </Text>
          <Text style={styles.groupDetail}>
            {item.adminIds.includes(user?.id || '') ? '👑 Admin' : '👤 Member'}
          </Text>
        </View>
        
        <View style={styles.groupActions}>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('GroupDetails', { groupId: item.id })}
            style={styles.actionButton}
          >
            View Details
          </Button>
          <Button
            mode="contained"
            onPress={() => navigation.navigate('Sessions', { groupId: item.id })}
            style={styles.actionButton}
          >
            Sessions
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search groups..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
        
        <Menu
          visible={sortMenuVisible}
          onDismiss={() => setSortMenuVisible(false)}
          anchor={
            <IconButton
              icon="sort"
              onPress={() => setSortMenuVisible(true)}
              style={styles.sortButton}
            />
          }
        >
          <Menu.Item
            onPress={() => {
              setSortBy('name');
              setSortMenuVisible(false);
            }}
            title="Sort by Name"
          />
          <Menu.Item
            onPress={() => {
              setSortBy('sport');
              setSortMenuVisible(false);
            }}
            title="Sort by Sport"
          />
          <Menu.Item
            onPress={() => {
              setSortBy('members');
              setSortMenuVisible(false);
            }}
            title="Sort by Members"
          />
          <Menu.Item
            onPress={() => {
              setSortBy('recent');
              setSortMenuVisible(false);
            }}
            title="Sort by Recent"
          />
        </Menu>
      </View>

      <FlatList
        data={filteredGroups}
        renderItem={renderGroup}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No groups found</Text>
            <Button
              mode="contained"
              onPress={() => navigation.navigate('CreateGroup')}
              style={styles.emptyButton}
            >
              Create Your First Group
            </Button>
          </View>
        }
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('CreateGroup')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'white',
    elevation: 2,
  },
  searchbar: {
    flex: 1,
    marginRight: 8,
  },
  sortButton: {
    margin: 0,
  },
  listContainer: {
    padding: 16,
  },
  groupCard: {
    marginBottom: 16,
    elevation: 2,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  groupTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  sportChip: {
    marginLeft: 10,
    backgroundColor: '#E3F2FD',
  },
  groupDescription: {
    marginBottom: 12,
    color: '#757575',
  },
  groupDetails: {
    marginBottom: 16,
  },
  groupDetail: {
    fontSize: 14,
    color: '#424242',
    marginBottom: 4,
  },
  groupActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    color: '#757575',
    marginBottom: 20,
  },
  emptyButton: {
    borderRadius: 8,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2196F3',
  },
});
