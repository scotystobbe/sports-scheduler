import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Paragraph,
  Button,
  Chip,
  Avatar,
  List,
  Divider,
  FAB,
} from 'react-native-paper';
import { Group, Session, User } from '../types';

interface GroupDetailsScreenProps {
  navigation: any;
  route: any;
}

export default function GroupDetailsScreen({ navigation, route }: GroupDetailsScreenProps) {
  const { groupId } = route.params;
  const [group, setGroup] = useState<Group | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [members, setMembers] = useState<User[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadGroupData();
  }, [groupId]);

  const loadGroupData = async () => {
    // Mock data - in real app, this would come from API
    const mockGroup: Group = {
      id: groupId,
      name: 'East Side Ballers',
      description: 'Casual basketball group for all skill levels. We play twice a week and welcome players of all abilities.',
      sport: 'Basketball',
      maxPlayers: 30,
      location: 'Community Center Court',
      adminIds: ['1'],
      memberIds: ['1', '2', '3', '4', '5'],
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const mockSessions: Session[] = [
      {
        id: '1',
        groupId: groupId,
        title: 'Tuesday Basketball',
        description: 'Regular Tuesday game',
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        startTime: '18:00',
        endTime: '20:00',
        location: 'Community Center Court',
        maxPlayers: 15,
        optInWindowHours: 24,
        isRecurring: true,
        status: 'opt_in_open' as any,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    const mockMembers: User[] = [
      { id: '1', name: 'John Doe', email: 'john@example.com', createdAt: new Date(), updatedAt: new Date() },
      { id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: new Date(), updatedAt: new Date() },
      { id: '3', name: 'Mike Johnson', email: 'mike@example.com', createdAt: new Date(), updatedAt: new Date() },
    ];

    setGroup(mockGroup);
    setSessions(mockSessions);
    setMembers(mockMembers);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadGroupData();
    setRefreshing(false);
  };

  if (!group) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Group Header */}
        <Card style={styles.headerCard}>
          <Card.Content>
            <View style={styles.groupHeader}>
              <Title style={styles.groupName}>{group.name}</Title>
              <Chip style={styles.sportChip}>{group.sport}</Chip>
            </View>
            <Paragraph style={styles.description}>{group.description}</Paragraph>
            
            <View style={styles.groupStats}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{group.memberIds.length}</Text>
                <Text style={styles.statLabel}>Members</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{group.maxPlayers}</Text>
                <Text style={styles.statLabel}>Max Players</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>{sessions.length}</Text>
                <Text style={styles.statLabel}>Sessions</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Location */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>📍 Location</Title>
            <Text style={styles.locationText}>{group.location}</Text>
          </Card.Content>
        </Card>

        {/* Upcoming Sessions */}
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Title style={styles.cardTitle}>Upcoming Sessions</Title>
              <Button
                mode="text"
                onPress={() => navigation.navigate('Sessions', { groupId })}
                compact
              >
                View All
              </Button>
            </View>
            
            {sessions.length > 0 ? (
              sessions.map((session) => (
                <TouchableOpacity
                  key={session.id}
                  onPress={() => navigation.navigate('SessionDetails', { sessionId: session.id })}
                >
                  <View style={styles.sessionItem}>
                    <Text style={styles.sessionTitle}>{session.title}</Text>
                    <Text style={styles.sessionDate}>
                      {session.date.toLocaleDateString()} at {session.startTime}
                    </Text>
                    <Chip style={styles.statusChip}>{session.status}</Chip>
                  </View>
                  <Divider style={styles.divider} />
                </TouchableOpacity>
              ))
            ) : (
              <Text style={styles.emptyText}>No upcoming sessions</Text>
            )}
          </Card.Content>
        </Card>

        {/* Members */}
        <Card style={styles.card}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Title style={styles.cardTitle}>Members ({members.length})</Title>
              <Button mode="text" compact>
                Invite
              </Button>
            </View>
            
            {members.map((member) => (
              <List.Item
                key={member.id}
                title={member.name}
                description={member.email}
                left={(props) => (
                  <Avatar.Text
                    {...props}
                    size={40}
                    label={member.name.charAt(0)}
                    style={styles.avatar}
                  />
                )}
                right={() => (
                  <Chip style={styles.adminChip}>
                    {group.adminIds.includes(member.id) ? 'Admin' : 'Member'}
                  </Chip>
                )}
              />
            ))}
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => navigation.navigate('CreateSession', { groupId })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCard: {
    margin: 16,
    elevation: 4,
  },
  groupHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  groupName: {
    fontSize: 24,
    fontWeight: 'bold',
    flex: 1,
  },
  sportChip: {
    backgroundColor: '#E3F2FD',
  },
  description: {
    fontSize: 16,
    color: '#757575',
    marginBottom: 16,
    lineHeight: 24,
  },
  groupStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: 12,
    color: '#757575',
    marginTop: 4,
  },
  card: {
    marginHorizontal: 16,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  locationText: {
    fontSize: 16,
    color: '#424242',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sessionItem: {
    paddingVertical: 8,
  },
  sessionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sessionDate: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 8,
  },
  statusChip: {
    alignSelf: 'flex-start',
    backgroundColor: '#4CAF50',
  },
  divider: {
    marginVertical: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#757575',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  avatar: {
    backgroundColor: '#2196F3',
  },
  adminChip: {
    backgroundColor: '#FFE0B2',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2196F3',
  },
});
