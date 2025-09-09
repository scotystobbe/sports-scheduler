import { Group, Session, User, SessionStatus } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1234567891',
    createdAt: new Date('2024-01-02'),
    updatedAt: new Date('2024-01-02'),
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1234567892',
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-03'),
  },
];

export const mockGroups: Group[] = [
  {
    id: '1',
    name: 'East Side Ballers',
    description: 'Casual basketball group for all skill levels. We play twice a week and welcome players of all abilities.',
    sport: 'Basketball',
    maxPlayers: 30,
    location: 'Community Center Court',
    adminIds: ['1'],
    memberIds: ['1', '2', '3', '4', '5'],
    isActive: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Soccer Sundays',
    description: 'Sunday morning soccer games at Riverside Park. All skill levels welcome!',
    sport: 'Soccer',
    maxPlayers: 22,
    location: 'Riverside Park',
    adminIds: ['1'],
    memberIds: ['1', '6', '7', '8'],
    isActive: true,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: '3',
    name: 'Tennis Club',
    description: 'Competitive tennis matches for intermediate to advanced players.',
    sport: 'Tennis',
    maxPlayers: 20,
    location: 'Tennis Courts',
    adminIds: ['2'],
    memberIds: ['2', '9', '10'],
    isActive: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
  },
];

export const mockSessions: Session[] = [
  {
    id: '1',
    groupId: '1',
    title: 'Tuesday Basketball',
    description: 'Regular Tuesday game. All skill levels welcome!',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    startTime: '18:00',
    endTime: '20:00',
    location: 'Community Center Court',
    maxPlayers: 15,
    optInWindowHours: 24,
    isRecurring: true,
    recurringPattern: {
      frequency: 'weekly',
      daysOfWeek: [2], // Tuesday
    },
    status: SessionStatus.OPT_IN_OPEN,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    groupId: '1',
    title: 'Thursday Basketball',
    description: 'Regular Thursday game. All skill levels welcome!',
    date: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // 4 days from now
    startTime: '18:00',
    endTime: '20:00',
    location: 'Community Center Court',
    maxPlayers: 15,
    optInWindowHours: 24,
    isRecurring: true,
    recurringPattern: {
      frequency: 'weekly',
      daysOfWeek: [4], // Thursday
    },
    status: SessionStatus.SCHEDULED,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    groupId: '2',
    title: 'Sunday Soccer',
    description: 'Sunday morning soccer match. Bring your cleats!',
    date: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // 6 days from now
    startTime: '10:00',
    endTime: '12:00',
    location: 'Riverside Park',
    maxPlayers: 22,
    optInWindowHours: 48,
    isRecurring: true,
    recurringPattern: {
      frequency: 'weekly',
      daysOfWeek: [0], // Sunday
    },
    status: SessionStatus.OPT_IN_CLOSED,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-20'),
  },
  {
    id: '4',
    groupId: '3',
    title: 'Tennis Tournament',
    description: 'Monthly tennis tournament. Sign up now!',
    date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    startTime: '14:00',
    endTime: '18:00',
    location: 'Tennis Courts',
    maxPlayers: 16,
    optInWindowHours: 72,
    isRecurring: false,
    status: SessionStatus.OPT_IN_OPEN,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
  },
];

export const getMockData = () => ({
  users: mockUsers,
  groups: mockGroups,
  sessions: mockSessions,
});

export const getGroupById = (id: string): Group | undefined => {
  return mockGroups.find(group => group.id === id);
};

export const getSessionById = (id: string): Session | undefined => {
  return mockSessions.find(session => session.id === id);
};

export const getSessionsByGroupId = (groupId: string): Session[] => {
  return mockSessions.filter(session => session.groupId === groupId);
};

export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};
