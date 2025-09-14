import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { AntDesign } from '@expo/vector-icons';

const Doorstep_service = () => {
  const [showDetails, setShowDetails] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [date, setDate] = useState('');
  const [fromTime, setFromTime] = useState('');
  const [toTime, setToTime] = useState('');
  const [fees, setFees] = useState('');
  const [selectedItem, setSelectedItem] = useState(null); // NEW

  const data = [
    { id: '1', date: 'May 22, 2023 - 10.00 AM', name: 'ABC', location: 'Katraj, Pune' },
    { id: '2', date: 'May 22, 2023 - 12.00 AM', name: 'ABC', location: 'Katraj, Pune' },
    { id: '3', date: 'May 22, 2023 - 1.00 PM', name: 'ABC', location: 'Katraj, Pune' },
    { id: '4', date: 'May 23, 2023 - 10.00 AM', name: 'ABC', location: 'Katraj, Pune' },
    { id: '5', date: 'May 24, 2023 - 10.00 AM', name: 'ABC', location: 'Katraj, Pune' },
  ];

  const renderListItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.date}>{item.date}</Text>
      <Text style={styles.name}>Patient Name : {item.name}</Text>
      <Text style={styles.location}>{item.location}</Text>
      <TouchableOpacity
        style={styles.viewButton}
        onPress={() => {
          setSelectedItem(item); // SET SELECTED ITEM
          setShowDetails(true);  // SHOW DETAILS SCREEN
        }}
      >
        <Text style={styles.viewText}>View</Text>
      </TouchableOpacity>
    </View>
  );

  if (showDetails && selectedItem) {
    const [appointmentDate, appointmentTime] = selectedItem.date.split(' - ');

    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={() => setShowDetails(false)} style={styles.backButton}>
          <AntDesign name="arrowleft" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.heading}>Details</Text>

        <View style={styles.card}>
          <Text>Patient Name : {selectedItem.name}</Text>
          <Text>Mobile No : 1234567890</Text>
          <Text>Address : ABC Society, ABC Chowk</Text>
          <Text>Doctors Speciality : General Physician</Text>
          <Text>Date : {appointmentDate}</Text>
          <Text>Time : {appointmentTime}</Text>
          <Text style={{ marginTop: 10 }}>Patient’s Problem : Headache and leg pain.</Text>
        </View>

        <Text style={styles.label}>Date*</Text>
        <TextInput placeholder="DD / MM / YYYY" value={date} onChangeText={setDate} style={styles.input} />

        <Text style={styles.label}>Time : From*</Text>
        <TextInput placeholder="HH:MM" value={fromTime} onChangeText={setFromTime} style={styles.input} />

        <Text style={styles.label}>To</Text>
        <TextInput placeholder="HH:MM" value={toTime} onChangeText={setToTime} style={styles.input} />

        <Text style={styles.label}>Doctor</Text>
        <View style={styles.picker}>
          <Picker selectedValue={selectedDoctor} onValueChange={(value) => setSelectedDoctor(value)}>
            <Picker.Item label="Choose Doctor" value="" />
            <Picker.Item label="Dr. A" value="Dr. A" />
            <Picker.Item label="Dr. B" value="Dr. B" />
          </Picker>
        </View>

        <Text style={styles.label}>Doorstep Fees*</Text>
        <TextInput placeholder="₹" value={fees} onChangeText={setFees} style={styles.input} />

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.acceptButton}>
            <Text style={styles.acceptText}>Accept</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Door Step Service</Text>
      <FlatList data={data} renderItem={renderListItem} keyExtractor={(item) => item.id} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#fff',
    flex: 1,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'center',
  },
  card: {
    backgroundColor: '#F9F9F9',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
  },
  date: {
    fontWeight: 'bold',
  },
  name: {
    marginTop: 5,
  },
  location: {
    marginBottom: 10,
  },
  viewButton: {
    backgroundColor: '#00AEEF',
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignSelf: 'flex-end',
    borderRadius: 10,
  },
  viewText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 15,
    zIndex: 1,
  },
  label: {
    marginTop: 10,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 15,
    padding: 10,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  picker: {
    borderWidth: 1,
    borderColor: '#01828B',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    backgroundColor: '#ccc',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  cancelText: {
    fontWeight: 'bold',
  },
  acceptButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  acceptText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default Doorstep_service;
