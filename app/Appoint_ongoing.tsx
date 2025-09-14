import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const historyData = [
  {
    id: '1',
    date: 'May 22, 2023',
    time: '10.00 AM - 12.00 AM',
    doctor: 'Dr. ABC',
    location: 'Katraj, Pune',
  },
  {
    id: '2',
    date: 'May 22, 2023',
    time: '10.00 AM - 12.00 AM',
    doctor: 'Dr. ABC',
    location: 'Katraj, Pune',
  },
  {
    id: '3',
    date: 'May 22, 2023',
    time: '10.00 AM - 12.00 AM',
    doctor: 'Dr. ABC',
    location: 'Katraj, Pune',
  },
];

const Appoint_ongoing = () => {
  const [selectedTab, setSelectedTab] = useState('On-Going');
  const navigation = useNavigation();

  const renderHistoryCard = ({ item }) => (
    <View style={styles.appointmentCard}>
      <Text style={styles.dateText}>
        {item.date} - {item.time}
      </Text>
      <Text style={styles.doctorText}>Doctor's Name : {item.doctor}</Text>
      <Text style={styles.locationText}>{item.location}</Text>
    </View>
  );

  const renderOnGoingDetails = () => (
    <View style={styles.detailsCard}>
      <Text style={styles.detailsText}>Patient Name : ABC</Text>
      <Text style={styles.detailsText}>City : Pune   Area : Handewadi</Text>
      <Text style={styles.detailsText}>Date : May 22, 2023</Text>
      <Text style={styles.detailsText}>Time : 10.00 - 12.00 AM</Text>
      <Text style={styles.detailsText}>Doctor’s Name : Dr. XYZ</Text>
      <Text style={styles.detailsText}>Doctor’s Number : 1234567890</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <AntDesign name="arrowleft" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Doorstep Appointments</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[
              styles.tabBox,
              selectedTab === 'On-Going' ? styles.tabBoxSelected : styles.tabBoxUnselected,
              { borderRightWidth: 1 },
            ]}
            onPress={() => setSelectedTab('On-Going')}
          >
            <Text
              style={[
                styles.tabBoxText,
                selectedTab === 'On-Going' ? styles.tabTextSelected : styles.tabTextUnselected,
              ]}
            >
              On-Going
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tabBox,
              selectedTab === 'History' ? styles.tabBoxSelected : styles.tabBoxUnselected,
            ]}
            onPress={() => setSelectedTab('History')}
          >
            <Text
              style={[
                styles.tabBoxText,
                selectedTab === 'History' ? styles.tabTextSelected : styles.tabTextUnselected,
              ]}
            >
              History
            </Text>
          </TouchableOpacity>
        </View>

        {selectedTab === 'On-Going' ? (
          renderOnGoingDetails()
        ) : (
          <FlatList
            data={historyData}
            renderItem={renderHistoryCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton}>
          <AntDesign name="home" size={25} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerButton}>
          <AntDesign name="calendar" size={25} color="black" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerButton}>
          <AntDesign name="user" size={25} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222',
    marginLeft: 10,
  },
  tabs: {
    flexDirection: 'row',
    width: '100%',
  },
  tabBox: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#BDBDBD',
    borderWidth: 1,
  },
  tabBoxSelected: {
    backgroundColor: '#E0E0E0',
  },
  tabBoxUnselected: {
    backgroundColor: '#F5F5F5',
  },
  tabBoxText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  tabTextSelected: {
    color: '#000',
  },
  tabTextUnselected: {
    color: '#888',
  },
  appointmentCard: {
    backgroundColor: '#fff',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 3,
  },
  dateText: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  doctorText: {
    marginBottom: 5,
  },
  locationText: {
    color: '#555',
  },
  detailsCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  detailsText: {
    fontSize: 14,
    marginBottom: 8,
    color: '#222',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  footerButton: {
    alignItems: 'center',
  },
});

export default Appoint_ongoing;
