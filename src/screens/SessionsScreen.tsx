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
import { Session, SessionStatus } from '../types';

interface SessionsScreenProps {
  navigation: any;
  route?: any;
}

export default function SessionsScreen({ navigation, route }: SessionsScreenProps) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [filteredSessions, setFilteredSessions] = useState<Session[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [filterMenuVisible, setFilterMenuVisible] = useState(false);
  const [statusFilter, setStatusFilter] = useState<SessionStatus | 'all'>('all');

  useEffect(() => {
    loadSessions();
  }, []);

  useEffect(() => {
    filterSessions();
  }, [searchQuery, sessions, statusFilter]);

  const loadSessions = async () => {
    // Mock data - in real app, this would come from API
    const mockSessions: Session[] = [
      {
        id: '1',
        groupId: '1',
        title: 'Basketball Game',
        description: 'Regular Tuesday game',
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        startTime: '18:00',
        endTime: '20:00',
        location: 'Community Center Court',
        maxPlayers: 15,
        optInWindowHours: 24,
        isRecurring: true,
        status: SessionStatus.OPT_IN_OPEN,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        groupId: '1',
        title: 'Basketball Game',
        description: 'Regular Thursday game',
        date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        startTime: '18:00',
        endTime: '20:00',
        location: 'Community Center Court',
        maxPlayers: 15,
        optInWindowHours: 24,
        isRecurring: true,
        status: SessionStatus.SCHEDULED,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '3',
        groupId: '2',
        title: 'Soccer Match',
        description: 'Sunday morning soccer',
        date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
        startTime: '10:00',
        endTime: '12:00',
        location: 'Riverside Park',
        maxPlayers: 22,
        optInWindowHours: 48,
        isRecurring: true,
        status: SessionStatus.OPT_IN_CLOSED,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    setSessions(mockSessions);
  };

  const filterSessions = () => {
    let filtered = sessions.filter(session => {
      const matchesSearch = session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        session.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        session.location.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || session.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });

    // Sort by date
    filtered.sort((a, b) => a.date.getTime() - b.date.getTime());

    setFilteredSessions(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSessions();
    setRefreshing(false);
  };

  const getStatusColor = (status: SessionStatus) => {
    switch (status) {
      case SessionStatus.OPT_IN_OPEN:
        return '#4CAF50';
      case SessionStatus.SCHEDULED:
        return '#2196F3';
      case SessionStatus.OPT_IN_CLOSED:
        return '#FF9800';
      case SessionStatus.IN_PROGRESS:
        return '#9C27B0';
      case SessionStatus.COMPLETED:
        return '#757575';
      case SessionStatus.CANCELLED:
        return '#F44336';
      default:
        return '#757575';
    }
  };

  const getStatusText = (status: SessionStatus) => {
    switch (status) {
      case SessionStatus.OPT_IN_OPEN:
        return 'Opt-in Open';
      case SessionStatus.SCHEDULED:
        return 'Scheduled';
      case SessionStatus.OPT_IN_CLOSED:
        return 'Opt-in Closed';
      case SessionStatus.IN_PROGRESS:
        return 'In Progress';
      case SessionStatus.COMPLETED:
        return 'Completed';
      case SessionStatus.CANCELLED:
        return 'Cancelled';
      default:
        return status;
    }
  };

  const renderSession = ({ item }: { item: Session }) => (
    <Card style={styles.sessionCard}>
      <Card.Content>
        <View style={styles.sessionHeader}>
          <Title style={styles.sessionTitle}>{item.title}</Title>
          <Chip
            style={[styles.statusChip, { backgroundColor: getStatusColor(item.status) }]}
            textStyle={styles.statusText}
          >
            {getStatusText(item.status)}
          </Chip>
        </View>
        
        {item.description && (
          <Paragraph style={styles.sessionDescription}>
            {item.description}
          </Paragraph>
        )}
        
        <View style={styles.sessionDetails}>
          <Text style={styles.sessionDetail}>
            �� {item.date.toLocaleDateString()}
          </Text>
          <Text style={styles.sessionDetail}>
            🕐 {item.startTime} - {item.endTime}
          </Text>
          <Text style={styles.sessionDetail}>
            📍 {item.location}
          </Text>
          <Text style={styles.sessionDetail}>
            👥 Max {item.maxPlayers} players
          </Text>
        </View>
        
        <View style={styles.sessionActions}>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('SessionDetails', { sessionId: item.id })}
            style={styles.actionButton}
          >
            View Details
          </Button>
          {item.status === SessionStatus.OPT_IN_OPEN && (
            <Button
              mode="contained"
              onPress={() => {
                // Handle opt-in logic
                console.log('Opting in to session:', item.id);
              }}
              style={styles.actionButton}
            >
              Opt In
            </Button>
          )}
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Searchbar
          placeholder="Search sessions..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
        
        <Menu
          visible={filterMenuVisible}
          onDismiss={() => setFilterMenuVisible(false)}
          anchor={
            <IconButton
              icon="filter"
              onPress={() => setFilterMenuVisible(true)}
              style={styles.filterButton}
            />
          }
        >
          <Menu.Item
            onPress={() => {
              setStatusFilter('all');
              setFilterMenuVisible(false);
            }}
            title="All Sessions"
          />
          <Menu.Item
            onPress={() => {
              setStatusFilter(SessionStatus.OPT_IN_OPEN);
              setFilterMenuVisible(false);
            }}
            title="Opt-in Open"
          />
          <Menu.Item
            onPress={() => {
              setStatusFilter(SessionStatus.SCHEDULED);
              setFilterMenuVisible(false);
            }}
            title="Scheduled"
          />
          <Menu.Item
            onPress={() => {
              setStatusFilter(SessionStatus.OPT_IN_CLOSED);
              setFilterMenuVisible(false);
            }}
            title="Opt-in Closed"
          />
        </Menu>
      </View>

      <FlatList
        data={filteredSessions}
        renderItem={renderSession}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No sessions found</Text>
            <Button
              mode="contained"
              onPress={() => navigation.navigate('CreateSession')}
              style={styles.emptyButton}
            >
              Create Your First Session
            </Button>
          </View>
        }
      />

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('CreateSession')}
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
  filterButton: {
    margin: 0,
  },
  listContainer: {
    padding: 16,
  },
  sessionCard: {
    marginBottom: 16,
    elevation: 2,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sessionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  statusChip: {
    marginLeft: 10,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
  },
  sessionDescription: {
    marginBottom: 12,
    color: '#757575',
  },
  sessionDetails: {
    marginBottom: 16,
  },
  sessionDetail: {
    fontSize: 14,
    color: '#424242',
    marginBottom: 4,
  },
  sessionActions: {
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
