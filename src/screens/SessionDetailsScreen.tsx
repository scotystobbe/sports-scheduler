import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Alert,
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
  ActivityIndicator,
} from 'react-native-paper';
import { Session, SessionParticipant, User, SessionStatus } from '../types';

interface SessionDetailsScreenProps {
  navigation: any;
  route: any;
}

export default function SessionDetailsScreen({ navigation, route }: SessionDetailsScreenProps) {
  const { sessionId } = route.params;
  const [session, setSession] = useState<Session | null>(null);
  const [participants, setParticipants] = useState<SessionParticipant[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isOptingIn, setIsOptingIn] = useState(false);

  useEffect(() => {
    loadSessionData();
  }, [sessionId]);

  const loadSessionData = async () => {
    // Mock data - in real app, this would come from API
    const mockSession: Session = {
      id: sessionId,
      groupId: '1',
      title: 'Basketball Game',
      description: 'Regular Tuesday game. All skill levels welcome!',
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
    };

    const mockParticipants: SessionParticipant[] = [
      {
        id: '1',
        sessionId: sessionId,
        userId: '1',
        user: { id: '1', name: 'John Doe', email: 'john@example.com', createdAt: new Date(), updatedAt: new Date() },
        optedInAt: new Date(),
        status: 'opted_in' as any,
        createdAt: new Date(),
      },
      {
        id: '2',
        sessionId: sessionId,
        userId: '2',
        user: { id: '2', name: 'Jane Smith', email: 'jane@example.com', createdAt: new Date(), updatedAt: new Date() },
        optedInAt: new Date(),
        status: 'opted_in' as any,
        createdAt: new Date(),
      },
    ];

    setSession(mockSession);
    setParticipants(mockParticipants);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSessionData();
    setRefreshing(false);
  };

  const handleOptIn = async () => {
    if (!session) return;

    if (participants.length >= session.maxPlayers) {
      Alert.alert('Session Full', 'This session is already full.');
      return;
    }

    setIsOptingIn(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock opt-in - in real app, this would call API
      const newParticipant: SessionParticipant = {
        id: Date.now().toString(),
        sessionId: sessionId,
        userId: 'current_user',
        user: { id: 'current_user', name: 'You', email: 'you@example.com', createdAt: new Date(), updatedAt: new Date() },
        optedInAt: new Date(),
        status: 'opted_in' as any,
        createdAt: new Date(),
      };

      setParticipants(prev => [...prev, newParticipant]);
      Alert.alert('Success', 'You have successfully opted in to this session!');
    } catch (error) {
      Alert.alert('Error', 'Failed to opt in. Please try again.');
    } finally {
      setIsOptingIn(false);
    }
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

  if (!session) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading session details...</Text>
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
        {/* Session Header */}
        <Card style={styles.headerCard}>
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
            
            {session.description && (
              <Paragraph style={styles.description}>{session.description}</Paragraph>
            )}
            
            <View style={styles.sessionInfo}>
              <Text style={styles.infoItem}>
                📅 {session.date.toLocaleDateString()}
              </Text>
              <Text style={styles.infoItem}>
                🕐 {session.startTime} - {session.endTime}
              </Text>
              <Text style={styles.infoItem}>
                📍 {session.location}
              </Text>
              <Text style={styles.infoItem}>
                👥 {participants.length}/{session.maxPlayers} players
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Participants */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>
              Participants ({participants.length}/{session.maxPlayers})
            </Title>
            
            {participants.length > 0 ? (
              participants.map((participant, index) => (
                <View key={participant.id}>
                  <List.Item
                    title={participant.user.name}
                    description={`Opted in: ${participant.optedInAt.toLocaleString()}`}
                    left={(props) => (
                      <Avatar.Text
                        {...props}
                        size={40}
                        label={participant.user.name.charAt(0)}
                        style={styles.avatar}
                      />
                    )}
                    right={() => (
                      <Chip style={styles.participantChip}>
                        {participant.status}
                      </Chip>
                    )}
                  />
                  {index < participants.length - 1 && <Divider />}
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>No participants yet</Text>
            )}
          </Card.Content>
        </Card>

        {/* Session Details */}
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Session Details</Title>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Opt-in Window:</Text>
              <Text style={styles.detailValue}>{session.optInWindowHours} hours before</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Recurring:</Text>
              <Text style={styles.detailValue}>{session.isRecurring ? 'Yes' : 'No'}</Text>
            </View>
            
            {session.isRecurring && session.recurringPattern && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Pattern:</Text>
                <Text style={styles.detailValue}>
                  {session.recurringPattern.frequency} on selected days
                </Text>
              </View>
            )}
          </Card.Content>
        </Card>
      </ScrollView>

      {/* Action Button */}
      {session.status === SessionStatus.OPT_IN_OPEN && (
        <View style={styles.actionContainer}>
          <Button
            mode="contained"
            onPress={handleOptIn}
            disabled={isOptingIn || participants.length >= session.maxPlayers}
            style={styles.optInButton}
            contentStyle={styles.buttonContent}
          >
            {isOptingIn ? (
              <ActivityIndicator color="white" />
            ) : participants.length >= session.maxPlayers ? (
              'Session Full'
            ) : (
              'Opt In'
            )}
          </Button>
        </View>
      )}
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
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#757575',
  },
  headerCard: {
    margin: 16,
    elevation: 4,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sessionTitle: {
    fontSize: 24,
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
  description: {
    fontSize: 16,
    color: '#757575',
    marginBottom: 16,
    lineHeight: 24,
  },
  sessionInfo: {
    marginTop: 8,
  },
  infoItem: {
    fontSize: 16,
    color: '#424242',
    marginBottom: 8,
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
  avatar: {
    backgroundColor: '#2196F3',
  },
  participantChip: {
    backgroundColor: '#E8F5E8',
  },
  emptyText: {
    fontSize: 16,
    color: '#757575',
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#424242',
  },
  detailValue: {
    fontSize: 16,
    color: '#757575',
  },
  actionContainer: {
    padding: 16,
    backgroundColor: 'white',
    elevation: 8,
  },
  optInButton: {
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
