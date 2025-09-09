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
  FAB,
  Chip,
  Avatar,
  Badge,
} from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import { Group, Session, SessionStatus } from '../types';

interface HomeScreenProps {
  navigation: any;
}

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const [refreshing, setRefreshing] = useState(false);
  const [upcomingSessions, setUpcomingSessions] = useState<Session[]>([]);
  const [myGroups, setMyGroups] = useState<Group[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    // Mock data - in real app, this would come from API
    const mockSessions: Session[] = [
      {
        id: '1',
        groupId: '1',
        title: 'Basketball Game',
        description: 'Regular Tuesday game',
        date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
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
        date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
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
    ];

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
    ];

    setUpcomingSessions(mockSessions);
    setMyGroups(mockGroups);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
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
      default:
        return status;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <LinearGradient
          colors={['#2196F3', '#1976D2']}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.greeting}>Welcome back,</Text>
              <Text style={styles.userName}>{user?.name}</Text>
            </View>
            <View style={styles.headerButtons}>
              <TouchableOpacity
                onPress={() => navigation.navigate('Notifications')}
                style={styles.notificationButton}
              >
                <Avatar.Icon
                  size={40}
                  icon="bell"
                  style={styles.notificationIcon}
                />
                {unreadCount > 0 && (
                  <Badge style={styles.badge}>{unreadCount}</Badge>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                onPress={logout}
                style={styles.logoutButton}
              >
                <Avatar.Icon
                  size={40}
                  icon="logout"
                  style={styles.logoutIcon}
                />
              </TouchableOpacity>
            </View>
          </View>
        </LinearGradient>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Text style={styles.statNumber}>{myGroups.length}</Text>
              <Text style={styles.statLabel}>Groups</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Text style={styles.statNumber}>{upcomingSessions.length}</Text>
              <Text style={styles.statLabel}>Upcoming</Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <Text style={styles.statNumber}>
                {upcomingSessions.filter(s => s.status === SessionStatus.OPT_IN_OPEN).length}
              </Text>
              <Text style={styles.statLabel}>Opt-in Open</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Upcoming Sessions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Title style={styles.sectionTitle}>Upcoming Sessions</Title>
            <Button
              mode="text"
              onPress={() => navigation.navigate('Sessions')}
              compact
            >
              View All
            </Button>
          </View>
          
          {upcomingSessions.map((session) => (
            <Card key={session.id} style={styles.sessionCard}>
              <Card.Content>
                <View style={styles.sessionHeader}>
                  <Title style={styles.sessionTitle}>{session.title}</Title>
                  <Chip
                    style={[styles.statusChip, { backgroundColor: getStatusColor(session.status) }]}
                    textStyle={styles.statusText}
                  >
                    {getStatusText(session.status)}
                  </Chip>
                </View>
                <Paragraph style={styles.sessionDescription}>
                  {session.description}
                </Paragraph>
                <View style={styles.sessionDetails}>
                  <Text style={styles.sessionDetail}>
                    📅 {session.date.toLocaleDateString()}
                  </Text>
                  <Text style={styles.sessionDetail}>
                    🕐 {session.startTime} - {session.endTime}
                  </Text>
                  <Text style={styles.sessionDetail}>
                    📍 {session.location}
                  </Text>
                </View>
                <View style={styles.sessionActions}>
                  <Button
                    mode="outlined"
                    onPress={() => navigation.navigate('SessionDetails', { sessionId: session.id })}
                    compact
                  >
                    View Details
                  </Button>
                  {session.status === SessionStatus.OPT_IN_OPEN && (
                    <Button
                      mode="contained"
                      onPress={() => {
                        // Handle opt-in logic
                        console.log('Opting in to session:', session.id);
                      }}
                      compact
                    >
                      Opt In
                    </Button>
                  )}
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* My Groups */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Title style={styles.sectionTitle}>My Groups</Title>
            <Button
              mode="text"
              onPress={() => navigation.navigate('Groups')}
              compact
            >
              View All
            </Button>
          </View>
          
          {myGroups.map((group) => (
            <Card key={group.id} style={styles.groupCard}>
              <Card.Content>
                <View style={styles.groupHeader}>
                  <Title style={styles.groupTitle}>{group.name}</Title>
                  <Chip style={styles.sportChip}>{group.sport}</Chip>
                </View>
                <Paragraph style={styles.groupDescription}>
                  {group.description}
                </Paragraph>
                <View style={styles.groupDetails}>
                  <Text style={styles.groupDetail}>
                    👥 {group.memberIds.length}/{group.maxPlayers} members
                  </Text>
                  <Text style={styles.groupDetail}>
                    📍 {group.location}
                  </Text>
                </View>
                <Button
                  mode="outlined"
                  onPress={() => navigation.navigate('GroupDetails', { groupId: group.id })}
                  style={styles.groupButton}
                >
                  View Group
                </Button>
              </Card.Content>
            </Card>
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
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
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greeting: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  notificationButton: {
    position: 'relative',
    marginRight: 10,
  },
  notificationIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  logoutButton: {
    position: 'relative',
  },
  logoutIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#F44336',
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: -15,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 5,
    elevation: 4,
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: 15,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: 12,
    color: '#757575',
    marginTop: 5,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  sessionCard: {
    marginBottom: 15,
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
    marginBottom: 10,
    color: '#757575',
  },
  sessionDetails: {
    marginBottom: 15,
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
  groupCard: {
    marginBottom: 15,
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
    marginBottom: 10,
    color: '#757575',
  },
  groupDetails: {
    marginBottom: 15,
  },
  groupDetail: {
    fontSize: 14,
    color: '#424242',
    marginBottom: 4,
  },
  groupButton: {
    alignSelf: 'flex-start',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#2196F3',
  },
});
