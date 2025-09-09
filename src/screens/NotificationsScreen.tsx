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
  Chip,
  Avatar,
  List,
  Divider,
  FAB,
} from 'react-native-paper';
import { useNotifications } from '../contexts/NotificationContext';
import { Notification, NotificationType } from '../types';

interface NotificationsScreenProps {
  navigation: any;
}

export default function NotificationsScreen({ navigation }: NotificationsScreenProps) {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [refreshing, setRefreshing] = useState(false);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const filteredNotifications = notifications.filter(notification => 
    filter === 'all' || !notification.isRead
  );

  const onRefresh = async () => {
    setRefreshing(true);
    // In real app, this would refresh notifications from API
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  const getNotificationIcon = (type: NotificationType) => {
    switch (type) {
      case NotificationType.SESSION_OPT_IN_OPEN:
        return 'calendar-plus';
      case NotificationType.SESSION_OPT_IN_CLOSED:
        return 'calendar-remove';
      case NotificationType.SESSION_REMINDER:
        return 'bell';
      case NotificationType.SESSION_CANCELLED:
        return 'calendar-cancel';
      case NotificationType.GROUP_INVITE:
        return 'account-plus';
      case NotificationType.GROUP_UPDATE:
        return 'account-group';
      default:
        return 'bell';
    }
  };

  const getNotificationColor = (type: NotificationType) => {
    switch (type) {
      case NotificationType.SESSION_OPT_IN_OPEN:
        return '#4CAF50';
      case NotificationType.SESSION_OPT_IN_CLOSED:
        return '#FF9800';
      case NotificationType.SESSION_REMINDER:
        return '#2196F3';
      case NotificationType.SESSION_CANCELLED:
        return '#F44336';
      case NotificationType.GROUP_INVITE:
        return '#9C27B0';
      case NotificationType.GROUP_UPDATE:
        return '#607D8B';
      default:
        return '#757575';
    }
  };

  const getNotificationTypeText = (type: NotificationType) => {
    switch (type) {
      case NotificationType.SESSION_OPT_IN_OPEN:
        return 'Opt-in Open';
      case NotificationType.SESSION_OPT_IN_CLOSED:
        return 'Opt-in Closed';
      case NotificationType.SESSION_REMINDER:
        return 'Reminder';
      case NotificationType.SESSION_CANCELLED:
        return 'Cancelled';
      case NotificationType.GROUP_INVITE:
        return 'Group Invite';
      case NotificationType.GROUP_UPDATE:
        return 'Group Update';
      default:
        return 'Notification';
    }
  };

  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      onPress={() => {
        if (!item.isRead) {
          markAsRead(item.id);
        }
      }}
    >
      <Card style={[styles.notificationCard, !item.isRead && styles.unreadCard]}>
        <Card.Content>
          <View style={styles.notificationHeader}>
            <Avatar.Icon
              size={40}
              icon={getNotificationIcon(item.type)}
              style={[styles.notificationIcon, { backgroundColor: getNotificationColor(item.type) }]}
            />
            <View style={styles.notificationContent}>
              <View style={styles.notificationTitleRow}>
                <Title style={[styles.notificationTitle, !item.isRead && styles.unreadTitle]}>
                  {item.title}
                </Title>
                <Chip
                  style={[styles.typeChip, { backgroundColor: getNotificationColor(item.type) }]}
                  textStyle={styles.typeChipText}
                >
                  {getNotificationTypeText(item.type)}
                </Chip>
              </View>
              <Paragraph style={styles.notificationMessage}>
                {item.message}
              </Paragraph>
              <Text style={styles.notificationTime}>
                {item.createdAt.toLocaleString()}
              </Text>
            </View>
            {!item.isRead && <View style={styles.unreadDot} />}
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header with filters */}
      <View style={styles.header}>
        <View style={styles.filterButtons}>
          <Button
            mode={filter === 'all' ? 'contained' : 'outlined'}
            onPress={() => setFilter('all')}
            style={styles.filterButton}
            compact
          >
            All ({notifications.length})
          </Button>
          <Button
            mode={filter === 'unread' ? 'contained' : 'outlined'}
            onPress={() => setFilter('unread')}
            style={styles.filterButton}
            compact
          >
            Unread ({unreadCount})
          </Button>
        </View>
        
        {unreadCount > 0 && (
          <Button
            mode="text"
            onPress={markAllAsRead}
            compact
          >
            Mark All Read
          </Button>
        )}
      </View>

      <FlatList
        data={filteredNotifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {filter === 'unread' ? 'No unread notifications' : 'No notifications yet'}
            </Text>
            <Paragraph style={styles.emptyDescription}>
              {filter === 'unread' 
                ? 'You\'re all caught up!' 
                : 'You\'ll receive notifications about sessions, groups, and more.'
              }
            </Paragraph>
          </View>
        }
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'white',
    elevation: 2,
  },
  filterButtons: {
    flexDirection: 'row',
  },
  filterButton: {
    marginRight: 8,
  },
  listContainer: {
    padding: 16,
  },
  notificationCard: {
    marginBottom: 12,
    elevation: 2,
  },
  unreadCard: {
    backgroundColor: '#E3F2FD',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  notificationIcon: {
    marginRight: 12,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
    marginRight: 8,
  },
  unreadTitle: {
    fontWeight: 'bold',
  },
  typeChip: {
    marginLeft: 8,
  },
  typeChipText: {
    color: 'white',
    fontSize: 10,
  },
  notificationMessage: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 8,
    lineHeight: 20,
  },
  notificationTime: {
    fontSize: 12,
    color: '#9E9E9E',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#2196F3',
    marginLeft: 8,
    marginTop: 4,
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
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyDescription: {
    fontSize: 14,
    color: '#9E9E9E',
    textAlign: 'center',
    lineHeight: 20,
  },
});
