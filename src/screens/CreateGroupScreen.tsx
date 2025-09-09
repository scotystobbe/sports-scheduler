import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import {
  Text,
  TextInput,
  Button,
  Card,
  Title,
  RadioButton,
  ActivityIndicator,
} from 'react-native-paper';
import { useAuth } from '../contexts/AuthContext';
import { Group } from '../types';

interface CreateGroupScreenProps {
  navigation: any;
}

const SPORTS = [
  'Basketball',
  'Soccer',
  'Tennis',
  'Volleyball',
  'Baseball',
  'Football',
  'Hockey',
  'Badminton',
  'Table Tennis',
  'Other',
];

export default function CreateGroupScreen({ navigation }: CreateGroupScreenProps) {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [sport, setSport] = useState('');
  const [maxPlayers, setMaxPlayers] = useState('');
  const [location, setLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateGroup = async () => {
    if (!name || !description || !sport || !maxPlayers || !location) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const maxPlayersNum = parseInt(maxPlayers);
    if (isNaN(maxPlayersNum) || maxPlayersNum < 2) {
      Alert.alert('Error', 'Maximum players must be at least 2');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock group creation - in real app, this would call API
      const newGroup: Group = {
        id: Date.now().toString(),
        name,
        description,
        sport,
        maxPlayers: maxPlayersNum,
        location,
        adminIds: [user?.id || ''],
        memberIds: [user?.id || ''],
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      Alert.alert(
        'Success',
        'Group created successfully!',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('GroupDetails', { groupId: newGroup.id }),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create group. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Create New Group</Title>
            
            <TextInput
              label="Group Name"
              value={name}
              onChangeText={setName}
              mode="outlined"
              style={styles.input}
              placeholder="e.g., East Side Ballers"
            />
            
            <TextInput
              label="Description"
              value={description}
              onChangeText={setDescription}
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.input}
              placeholder="Describe your group..."
            />
            
            <Text style={styles.sectionTitle}>Sport</Text>
            <View style={styles.radioGroup}>
              {SPORTS.map((sportOption) => (
                <View key={sportOption} style={styles.radioItem}>
                  <RadioButton
                    value={sportOption}
                    status={sport === sportOption ? 'checked' : 'unchecked'}
                    onPress={() => setSport(sportOption)}
                  />
                  <Text style={styles.radioLabel}>{sportOption}</Text>
                </View>
              ))}
            </View>
            
            <TextInput
              label="Maximum Players"
              value={maxPlayers}
              onChangeText={setMaxPlayers}
              mode="outlined"
              keyboardType="numeric"
              style={styles.input}
              placeholder="e.g., 15"
            />
            
            <TextInput
              label="Location"
              value={location}
              onChangeText={setLocation}
              mode="outlined"
              style={styles.input}
              placeholder="e.g., Community Center Court"
            />
            
            <Button
              mode="contained"
              onPress={handleCreateGroup}
              style={styles.createButton}
              disabled={isLoading}
              contentStyle={styles.buttonContent}
            >
              {isLoading ? <ActivityIndicator color="white" /> : 'Create Group'}
            </Button>
          </Card.Content>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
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
  card: {
    margin: 16,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    marginTop: 8,
  },
  radioGroup: {
    marginBottom: 16,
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
  createButton: {
    marginTop: 20,
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
