# Getting Started with Sports Scheduler

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the Development Server**
   ```bash
   npm start
   ```

3. **Run on Your Device/Simulator**
   - **iOS**: Press `i` in the terminal or run `npm run ios`
   - **Android**: Press `a` in the terminal or run `npm run android`
   - **Web**: Press `w` in the terminal or run `npm run web`

## App Overview

The Sports Scheduler app is a comprehensive solution for managing casual sports groups where there are more players than available spots. Here's what you can do:

### 🏀 Core Features

1. **User Authentication**
   - Login/Register with email and password
   - User profile management
   - Secure authentication flow

2. **Group Management**
   - Create sports groups (Basketball, Soccer, Tennis, etc.)
   - Set group capacity limits
   - Admin and member roles
   - Group details and member management

3. **Session Scheduling**
   - Create one-time or recurring sessions
   - Set opt-in windows (e.g., 24 hours before)
   - Configure session capacity
   - Flexible scheduling patterns

4. **Opt-in System**
   - First-come-first-served opt-in
   - Real-time capacity tracking
   - Fair access for all members
   - Automatic session management

5. **Notifications**
   - Push notifications for opt-in windows
   - Email and SMS notifications
   - Session reminders and updates
   - Group announcements

### 📱 App Screens

- **Login/Register**: Authentication screens with beautiful UI
- **Home Dashboard**: Overview of groups, sessions, and quick stats
- **Groups**: Browse and manage your sports groups
- **Sessions**: View and opt into upcoming sessions
- **Profile**: User profile and activity tracking
- **Settings**: App preferences and notification settings
- **Notifications**: Centralized notification center

### 🎯 Key Use Cases

1. **"East Side Ballers" Basketball Group**
   - 30 members, 15 spots per session
   - Tuesday and Thursday games
   - 24-hour opt-in window
   - First 15 to opt-in get to play

2. **"Soccer Sundays" Group**
   - 22 members, 22 spots per session
   - Sunday morning games
   - 48-hour opt-in window
   - Everyone can usually play

3. **"Tennis Club"**
   - 20 members, 16 spots per tournament
   - Monthly tournaments
   - 72-hour opt-in window
   - Competitive play

### 🔧 Technical Features

- **React Native + Expo**: Cross-platform mobile development
- **TypeScript**: Type-safe development
- **Material Design**: Beautiful, consistent UI with React Native Paper
- **Context API**: State management for auth and notifications
- **AsyncStorage**: Local data persistence
- **Expo Notifications**: Push notification handling
- **Navigation**: Smooth screen transitions

### 🚀 Demo Data

The app comes with mock data to demonstrate functionality:
- 3 sample users
- 3 sports groups (Basketball, Soccer, Tennis)
- 4 upcoming sessions with different statuses
- Sample notifications and user activity

### 📋 Next Steps

1. **Run the App**: Follow the quick start instructions above
2. **Explore Features**: Try creating groups, scheduling sessions, and opting in
3. **Customize**: Modify the mock data in `src/services/mockData.ts`
4. **Extend**: Add new features like real-time chat, payments, or analytics

### 🛠 Development

- **Type Checking**: `npx tsc --noEmit`
- **Linting**: `npm run lint` (if configured)
- **Testing**: `npm test` (if configured)

### 📱 Platform Support

- **iOS**: Full support with native features
- **Android**: Full support with material design
- **Web**: Basic support for development and testing

### �� UI/UX Highlights

- **Modern Design**: Clean, intuitive interface
- **Responsive Layout**: Works on phones and tablets
- **Accessibility**: Screen reader support
- **Smooth Animations**: Polished user experience
- **Consistent Theming**: Material Design 3 principles

### 🔐 Security Features

- **Secure Authentication**: Mock authentication system
- **Data Validation**: Input validation and error handling
- **Privacy Controls**: User data management
- **Notification Permissions**: Proper permission handling

## Troubleshooting

### Common Issues

1. **Metro bundler issues**: Clear cache with `npx expo start -c`
2. **TypeScript errors**: Run `npx tsc --noEmit` to check
3. **Dependency issues**: Delete `node_modules` and run `npm install`
4. **Expo CLI issues**: Update with `npm install -g @expo/cli`

### Getting Help

- Check the README.md for detailed documentation
- Review the code comments for implementation details
- Check the Expo documentation for platform-specific issues

## License

This project is licensed under the MIT License.
