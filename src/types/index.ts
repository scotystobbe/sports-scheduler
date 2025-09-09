export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  profileImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Group {
  id: string;
  name: string;
  description: string;
  sport: string;
  maxPlayers: number;
  location: string;
  adminIds: string[];
  memberIds: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Session {
  id: string;
  groupId: string;
  title: string;
  description?: string;
  date: Date;
  startTime: string;
  endTime: string;
  location: string;
  maxPlayers: number;
  optInWindowHours: number; // Hours before session when opt-in opens
  isRecurring: boolean;
  recurringPattern?: RecurringPattern;
  status: SessionStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface RecurringPattern {
  frequency: 'weekly' | 'biweekly' | 'monthly';
  daysOfWeek: number[]; // 0 = Sunday, 1 = Monday, etc.
  endDate?: Date;
}

export enum SessionStatus {
  SCHEDULED = 'scheduled',
  OPT_IN_OPEN = 'opt_in_open',
  OPT_IN_CLOSED = 'opt_in_closed',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export interface SessionParticipant {
  id: string;
  sessionId: string;
  userId: string;
  user: User;
  optedInAt: Date;
  status: ParticipantStatus;
  createdAt: Date;
}

export enum ParticipantStatus {
  OPTED_IN = 'opted_in',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
  NO_SHOW = 'no_show',
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: NotificationType;
  data?: any;
  isRead: boolean;
  createdAt: Date;
}

export enum NotificationType {
  SESSION_OPT_IN_OPEN = 'session_opt_in_open',
  SESSION_OPT_IN_CLOSED = 'session_opt_in_closed',
  SESSION_REMINDER = 'session_reminder',
  SESSION_CANCELLED = 'session_cancelled',
  GROUP_INVITE = 'group_invite',
  GROUP_UPDATE = 'group_update',
  GENERAL = 'general',
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

export interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  sendNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => Promise<void>;
}
