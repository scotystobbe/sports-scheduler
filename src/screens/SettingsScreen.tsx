import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  List,
  Switch,
  Button,
  Divider,
  RadioButton,
} from 'react-native-paper';
import { useAuth } from '../contexts/AuthContext';

interface SettingsScreenProps {
  navigation: any;
}

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const { user } = useAuth();
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [reminderTime, setReminderTime] = useState('1');
  const [theme, setTheme] = useState('light');

  const handleSaveSettings = () => {
    // In real app, this would save to backend
    Alert.alert('Success', 'Settings saved successfully');
  };

  const handleClearCache = () => {
    Alert.alert(
      'Clear Cache',
      'This will clear all cached data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', onPress: () => Alert.alert('Success', 'Cache cleared') },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
          Alert.alert('Account Deleted', 'Your account has been deleted');
          // In real app, this would call delete account API
        }},
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Notification Settings */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Notifications</Title>
          
          <List.Item
            title="Push Notifications"
            description="Receive push notifications on your device"
            right={() => (
              <Switch
                value={pushNotifications}
                onValueChange={setPushNotifications}
              />
            )}
            style={styles.listItem}
          />
          
          <Divider />
          
          <List.Item
            title="Email Notifications"
            description="Receive notifications via email"
            right={() => (
              <Switch
                value={emailNotifications}
                onValueChange={setEmailNotifications}
              />
            )}
            style={styles.listItem}
          />
          
          <Divider />
          
          <List.Item
            title="SMS Notifications"
            description="Receive notifications via text message"
            right={() => (
              <Switch
                value={smsNotifications}
                onValueChange={setSmsNotifications}
              />
            )}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      {/* Reminder Settings */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Reminders</Title>
          
          <Text style={styles.sectionLabel}>Remind me before sessions:</Text>
          <View style={styles.radioGroup}>
            <View style={styles.radioItem}>
              <RadioButton
                value="1"
                status={reminderTime === '1' ? 'checked' : 'unchecked'}
                onPress={() => setReminderTime('1')}
              />
              <Text style={styles.radioLabel}>1 hour before</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton
                value="24"
                status={reminderTime === '24' ? 'checked' : 'unchecked'}
                onPress={() => setReminderTime('24')}
              />
              <Text style={styles.radioLabel}>24 hours before</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton
                value="48"
                status={reminderTime === '48' ? 'checked' : 'unchecked'}
                onPress={() => setReminderTime('48')}
              />
              <Text style={styles.radioLabel}>48 hours before</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Appearance Settings */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Appearance</Title>
          
          <Text style={styles.sectionLabel}>Theme:</Text>
          <View style={styles.radioGroup}>
            <View style={styles.radioItem}>
              <RadioButton
                value="light"
                status={theme === 'light' ? 'checked' : 'unchecked'}
                onPress={() => setTheme('light')}
              />
              <Text style={styles.radioLabel}>Light</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton
                value="dark"
                status={theme === 'dark' ? 'checked' : 'unchecked'}
                onPress={() => setTheme('dark')}
              />
              <Text style={styles.radioLabel}>Dark</Text>
            </View>
            <View style={styles.radioItem}>
              <RadioButton
                value="auto"
                status={theme === 'auto' ? 'checked' : 'unchecked'}
                onPress={() => setTheme('auto')}
              />
              <Text style={styles.radioLabel}>Auto</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Data Management */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Data Management</Title>
          
          <List.Item
            title="Clear Cache"
            description="Clear all cached data to free up space"
            left={(props) => <List.Icon {...props} icon="delete" />}
            onPress={handleClearCache}
            style={styles.listItem}
          />
          
          <Divider />
          
          <List.Item
            title="Export Data"
            description="Download a copy of your data"
            left={(props) => <List.Icon {...props} icon="download" />}
            onPress={() => Alert.alert('Export', 'Data export feature coming soon')}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      {/* Account Settings */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Account</Title>
          
          <List.Item
            title="Change Password"
            description="Update your password"
            left={(props) => <List.Icon {...props} icon="lock" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => Alert.alert('Change Password', 'Password change feature coming soon')}
            style={styles.listItem}
          />
          
          <Divider />
          
          <List.Item
            title="Privacy Policy"
            description="View our privacy policy"
            left={(props) => <List.Icon {...props} icon="shield-account" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => Alert.alert('Privacy Policy', 'Privacy policy feature coming soon')}
            style={styles.listItem}
          />
          
          <Divider />
          
          <List.Item
            title="Terms of Service"
            description="View terms of service"
            left={(props) => <List.Icon {...props} icon="file-document" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => Alert.alert('Terms of Service', 'Terms of service feature coming soon')}
            style={styles.listItem}
          />
        </Card.Content>
      </Card>

      {/* Danger Zone */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Danger Zone</Title>
          
          <List.Item
            title="Delete Account"
            description="Permanently delete your account and all data"
            left={(props) => <List.Icon {...props} icon="delete-forever" color="#F44336" />}
            onPress={handleDeleteAccount}
            style={styles.listItem}
            titleStyle={styles.dangerText}
            descriptionStyle={styles.dangerText}
          />
        </Card.Content>
      </Card>

      {/* Save Button */}
      <View style={styles.saveContainer}>
        <Button
          mode="contained"
          onPress={handleSaveSettings}
          style={styles.saveButton}
          contentStyle={styles.buttonContent}
        >
          Save Settings
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  card: {
    margin: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  listItem: {
    paddingVertical: 8,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 12,
    color: '#424242',
  },
  radioGroup: {
    marginBottom: 8,
  },
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  radioLabel: {
    marginLeft: 8,
    fontSize: 16,
  },
  dangerText: {
    color: '#F44336',
  },
  saveContainer: {
    padding: 16,
  },
  saveButton: {
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
