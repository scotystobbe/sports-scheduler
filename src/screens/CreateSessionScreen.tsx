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
  Switch,
} from 'react-native-paper';
import { Session, RecurringPattern } from '../types';

interface CreateSessionScreenProps {
  navigation: any;
  route?: any;
}

const DAYS_OF_WEEK = [
  { value: 0, label: 'Sunday' },
  { value: 1, label: 'Monday' },
  { value: 2, label: 'Tuesday' },
  { value: 3, label: 'Wednesday' },
  { value: 4, label: 'Thursday' },
  { value: 5, label: 'Friday' },
  { value: 6, label: 'Saturday' },
];

export default function CreateSessionScreen({ navigation, route }: CreateSessionScreenProps) {
  const { groupId } = route?.params || {};
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [location, setLocation] = useState('');
  const [maxPlayers, setMaxPlayers] = useState('');
  const [optInWindowHours, setOptInWindowHours] = useState('24');
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringFrequency, setRecurringFrequency] = useState<'weekly' | 'biweekly' | 'monthly'>('weekly');
  const [selectedDays, setSelectedDays] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleCreateSession = async () => {
    if (!title || !date || !startTime || !endTime || !location || !maxPlayers) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const maxPlayersNum = parseInt(maxPlayers);
    if (isNaN(maxPlayersNum) || maxPlayersNum < 2) {
      Alert.alert('Error', 'Maximum players must be at least 2');
      return;
    }

    const optInHours = parseInt(optInWindowHours);
    if (isNaN(optInHours) || optInHours < 1) {
      Alert.alert('Error', 'Opt-in window must be at least 1 hour');
      return;
    }

    if (isRecurring && selectedDays.length === 0) {
      Alert.alert('Error', 'Please select at least one day for recurring sessions');
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock session creation - in real app, this would call API
      const recurringPattern: RecurringPattern | undefined = isRecurring ? {
        frequency: recurringFrequency,
        daysOfWeek: selectedDays,
      } : undefined;

      const newSession: Session = {
        id: Date.now().toString(),
        groupId: groupId || '1',
        title,
        description,
        date: new Date(date),
        startTime,
        endTime,
        location,
        maxPlayers: maxPlayersNum,
        optInWindowHours: optInHours,
        isRecurring,
        recurringPattern,
        status: 'scheduled' as any,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      Alert.alert(
        'Success',
        'Session created successfully!',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('SessionDetails', { sessionId: newSession.id }),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create session. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleDay = (day: number) => {
    setSelectedDays(prev => 
      prev.includes(day) 
        ? prev.filter(d => d !== day)
        : [...prev, day]
    );
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.title}>Create New Session</Title>
            
            <TextInput
              label="Session Title *"
              value={title}
              onChangeText={setTitle}
              mode="outlined"
              style={styles.input}
              placeholder="e.g., Tuesday Basketball Game"
            />
            
            <TextInput
              label="Description"
              value={description}
              onChangeText={setDescription}
              mode="outlined"
              multiline
              numberOfLines={3}
              style={styles.input}
              placeholder="Optional description..."
            />
            
            <TextInput
              label="Date *"
              value={date}
              onChangeText={setDate}
              mode="outlined"
              style={styles.input}
              placeholder="YYYY-MM-DD"
            />
            
            <View style={styles.timeRow}>
              <TextInput
                label="Start Time *"
                value={startTime}
                onChangeText={setStartTime}
                mode="outlined"
                style={[styles.input, styles.timeInput]}
                placeholder="18:00"
              />
              <TextInput
                label="End Time *"
                value={endTime}
                onChangeText={setEndTime}
                mode="outlined"
                style={[styles.input, styles.timeInput]}
                placeholder="20:00"
              />
            </View>
            
            <TextInput
              label="Location *"
              value={location}
              onChangeText={setLocation}
              mode="outlined"
              style={styles.input}
              placeholder="e.g., Community Center Court"
            />
            
            <TextInput
              label="Maximum Players *"
              value={maxPlayers}
              onChangeText={setMaxPlayers}
              mode="outlined"
              keyboardType="numeric"
              style={styles.input}
              placeholder="15"
            />
            
            <TextInput
              label="Opt-in Window (hours before session)"
              value={optInWindowHours}
              onChangeText={setOptInWindowHours}
              mode="outlined"
              keyboardType="numeric"
              style={styles.input}
              placeholder="24"
            />
            
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Recurring Session</Text>
              <Switch
                value={isRecurring}
                onValueChange={setIsRecurring}
              />
            </View>
            
            {isRecurring && (
              <>
                <Text style={styles.sectionTitle}>Recurring Pattern</Text>
                
                <View style={styles.radioGroup}>
                  <View style={styles.radioItem}>
                    <RadioButton
                      value="weekly"
                      status={recurringFrequency === 'weekly' ? 'checked' : 'unchecked'}
                      onPress={() => setRecurringFrequency('weekly')}
                    />
                    <Text style={styles.radioLabel}>Weekly</Text>
                  </View>
                  <View style={styles.radioItem}>
                    <RadioButton
                      value="biweekly"
                      status={recurringFrequency === 'biweekly' ? 'checked' : 'unchecked'}
                      onPress={() => setRecurringFrequency('biweekly')}
                    />
                    <Text style={styles.radioLabel}>Bi-weekly</Text>
                  </View>
                  <View style={styles.radioItem}>
                    <RadioButton
                      value="monthly"
                      status={recurringFrequency === 'monthly' ? 'checked' : 'unchecked'}
                      onPress={() => setRecurringFrequency('monthly')}
                    />
                    <Text style={styles.radioLabel}>Monthly</Text>
                  </View>
                </View>
                
                <Text style={styles.sectionTitle}>Days of Week</Text>
                <View style={styles.daysGrid}>
                  {DAYS_OF_WEEK.map((day) => (
                    <Button
                      key={day.value}
                      mode={selectedDays.includes(day.value) ? 'contained' : 'outlined'}
                      onPress={() => toggleDay(day.value)}
                      style={styles.dayButton}
                      compact
                    >
                      {day.label}
                    </Button>
                  ))}
                </View>
              </>
            )}
            
            <Button
              mode="contained"
              onPress={handleCreateSession}
              style={styles.createButton}
              disabled={isLoading}
              contentStyle={styles.buttonContent}
            >
              {isLoading ? <ActivityIndicator color="white" /> : 'Create Session'}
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
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeInput: {
    flex: 1,
    marginHorizontal: 4,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '500',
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
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  dayButton: {
    width: '30%',
    marginBottom: 8,
  },
  createButton: {
    marginTop: 20,
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
