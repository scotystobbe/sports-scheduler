# Sports Scheduler App

A comprehensive React Native Expo app for managing casual sports groups and leagues. This app facilitates the organization of sports groups where there are more players than available spots, requiring a fair opt-in system.

## Features

### Core Functionality
- **User Authentication**: Secure login and registration system
- **Group Management**: Create and manage sports groups with admin controls
- **Session Scheduling**: Create one-time or recurring sessions with configurable opt-in windows
- **Opt-in System**: First-come-first-served opt-in system for limited spots
- **Real-time Notifications**: Push, email, and SMS notifications for important events
- **User Profiles**: Comprehensive user profiles with activity tracking

### Key Features
- **Smart Scheduling**: Recurring sessions with flexible patterns (weekly, bi-weekly, monthly)
- **Opt-in Windows**: Configurable time windows before sessions when players can opt-in
- **Capacity Management**: Automatic handling of group capacity limits
- **Multi-channel Notifications**: 
  - Push notifications for immediate alerts
  - Email notifications for important updates
  - SMS notifications for critical reminders
- **Group Administration**: Admin controls for managing groups and sessions
- **Activity Tracking**: User statistics and participation history

### User Interface
- **Modern Design**: Clean, intuitive interface using React Native Paper
- **Responsive Layout**: Optimized for both phones and tablets
- **Dark/Light Theme**: User preference support
- **Accessibility**: Screen reader and accessibility support

## Technical Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and tools
- **TypeScript**: Type-safe development
- **React Navigation**: Navigation between screens
- **React Native Paper**: Material Design components
- **AsyncStorage**: Local data persistence
- **Expo Notifications**: Push notification handling
- **Context API**: State management

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SportsScheduler
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
npm run ios     # iOS Simulator
npm run android # Android Emulator
npm run web     # Web Browser
```

## Project Structure

```
src/
├── screens/           # All app screens
│   ├── LoginScreen.tsx
│   ├── RegisterScreen.tsx
│   ├── HomeScreen.tsx
│   ├── GroupsScreen.tsx
│   ├── CreateGroupScreen.tsx
│   ├── GroupDetailsScreen.tsx
│   ├── SessionsScreen.tsx
│   ├── CreateSessionScreen.tsx
│   ├── SessionDetailsScreen.tsx
│   ├── ProfileScreen.tsx
│   ├── SettingsScreen.tsx
│   └── NotificationsScreen.tsx
├── contexts/          # React Context providers
│   ├── AuthContext.tsx
│   └── NotificationContext.tsx
├── types/             # TypeScript type definitions
│   └── index.ts
├── theme/             # App theming
│   └── theme.ts
├── components/        # Reusable components
├── services/          # API and external services
└── utils/             # Utility functions
```

## Key Concepts

### Groups
- Sports groups with defined capacity limits
- Admin and member roles
- Group-specific settings and rules

### Sessions
- Individual playing sessions within groups
- Configurable opt-in windows
- Recurring session support
- Status tracking (scheduled, opt-in open, etc.)

### Opt-in System
- Time-based opt-in windows before sessions
- First-come-first-served allocation
- Automatic capacity management
- Fair access for all group members

### Notifications
- Session opt-in reminders
- Group updates and changes
- Session cancellations
- Customizable notification preferences

## Usage Examples

### Creating a Group
1. Navigate to "My Groups"
2. Tap "Create Group"
3. Fill in group details (name, sport, capacity, location)
4. Set group rules and preferences

### Scheduling a Session
1. Go to group details
2. Tap "Create Session"
3. Set date, time, and location
4. Configure opt-in window
5. Choose recurring pattern if needed

### Opting into a Session
1. View upcoming sessions
2. Find sessions with "Opt-in Open" status
3. Tap "Opt In" to join
4. Receive confirmation

## Future Enhancements

- **Real-time Chat**: Group messaging and communication
- **Payment Integration**: Fee collection for paid groups
- **Weather Integration**: Weather-based session management
- **Skill Level Matching**: Match players by skill level
- **Tournament Management**: Organize tournaments and competitions
- **Analytics Dashboard**: Group and user analytics
- **Social Features**: Player profiles and social connections

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact [your-email@example.com] or create an issue in the repository.
