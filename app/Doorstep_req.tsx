import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, SafeAreaView, ScrollView } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Picker } from '@react-native-picker/picker';
import { AntDesign } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Doorstep_Req = () => {
  const navigation = useNavigation();
  const [selectedReviewer, setSelectedReviewer] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [status, setStatus] = useState('');
  const [activeTab, setActiveTab] = useState('ongoing');

  // Function to pick a document
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true
      });

      if (result.canceled) {
        console.log("User cancelled document selection.");
        return;
      }

      if (result.assets && result.assets.length > 0) {
        setSelectedFile(result.assets[0]); // Fix for latest expo-document-picker
      } else {
        setSelectedFile(result);
      }
    } catch (error) {
      console.error('Error picking document:', error);
    }
  };

  // Handle Send button
  const handleSend = () => {
    if (!selectedFile) {
      Alert.alert("Error", "Please upload a prescription before sending.");
      return;
    }
    if (!selectedReviewer) {
      Alert.alert("Error", "Please choose a reviewer before sending.");
      return;
    }

    setStatus("Sent and Approved");
    Alert.alert("Success", "Prescription sent for review!");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f9f9f9' }}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <AntDesign name="arrowleft" size={24} color="black" />
          </TouchableOpacity>
          <Text style={styles.header}>Doorstep Appointments</Text>
        </View>

        {/* Tab Bar */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'ongoing' ? styles.activeTab : styles.inactiveTab]}
            onPress={() => setActiveTab('ongoing')}
          >
            <Text style={styles.tabText}>On-Going</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'history' ? styles.activeTab : styles.inactiveTab]}
            onPress={() => setActiveTab('history')}
          >
            <Text style={styles.tabText}>History</Text>
          </TouchableOpacity>
        </View>

        <ScrollView>
          {activeTab === 'ongoing' ? (
            <View style={styles.card}>
              <Text style={styles.detailText}>Patient Name: ABC</Text>
              <Text style={styles.detailText}>Date: May 22, 2023</Text>
              <Text style={styles.detailText}>Time: 10:00 - 12:00 AM</Text>

              {/* Upload Section */}
              <View style={styles.row}>
                <Text style={styles.label}>Upload Prescription for Review</Text>
                <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
                  <Text style={styles.uploadButtonText}>Upload</Text>
                </TouchableOpacity>
              </View>
              {selectedFile && (
                <Text style={styles.fileText}>
                  Selected: {selectedFile.name || 'File Uploaded'}
                </Text>
              )}

              {/* Reviewer Dropdown */}
              <View style={styles.row}>
                <Text style={styles.label}>Choose Reviewer</Text>
                <View style={styles.pickerContainer}>
                  <Picker
                    selectedValue={selectedReviewer}
                    onValueChange={(itemValue) => setSelectedReviewer(itemValue)}
                    style={styles.picker}
                  >
                    <Picker.Item label="Choose Reviewer" value="" />
                    <Picker.Item label="Dr. ABC" value="Dr. ABC" />
                    <Picker.Item label="Dr. DEF" value="Dr. DEF" />
                    <Picker.Item label="Dr. XYZ" value="Dr. XYZ" />
                  </Picker>
                </View>
              </View>

              {/* Send Button */}
              <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                <Text style={styles.sendButtonText}>Send</Text>
              </TouchableOpacity>

              {/* Status Display */}
              {status ? <Text style={styles.statusText}>Status: {status}</Text> : null}
            </View>
          ) : (
            // History Screen
            <View style={styles.historyContainer}>
              {[1, 2, 3].map((item, index) => (
                <View key={index} style={styles.card}>
                  <Text style={styles.detailText}>Patient Name: ABC</Text>
                  <Text style={styles.detailText}>Date: May 22, 2023</Text>
                  <Text style={styles.detailText}>Time: 10:00 - 12:00 AM</Text>
                  <Text style={styles.detailText}>Prescription for Review: Uploaded</Text>
                  <Text style={styles.detailText}>Reviewer: Dr. ABC</Text>
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    padding: 16,
    backgroundColor: '#f9f9f9',
    paddingTop: 30 
  },
  headerContainer: { 
    flexDirection: 'row', 
    alignItems: 'center',
    marginBottom: 16 

  },
  header: { 
    fontSize: 18, 
    fontWeight: 'bold',
    textAlign: 'center',
    flex: 1 

  },
  backButton: { 
    position: 'absolute',
    left: 10 },
  
  tabBar: { flexDirection: 'row', justifyContent: 'center', borderWidth: 1, borderColor: '#ccc', borderRadius: 10, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 8, textAlign: 'center', fontSize: 16, fontWeight: '500', borderRightWidth: 1, borderRightColor: '#ccc' },
  activeTab: { backgroundColor: '#d9d9d9' },
  inactiveTab: { backgroundColor: '#fff' },
  tabText: { textAlign: 'center', fontSize: 16, fontWeight: '500' },

  card: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 10 },
  detailText: { fontSize: 16, marginBottom: 8 },

  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: 10 },
  label: { fontSize: 16, color: '#333' },

  uploadButton: { backgroundColor: '#007bff', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  uploadButtonText: { color: '#fff', fontWeight: '600' },

  fileText: { fontSize: 14, color: '#333', marginTop: 8 },

  pickerContainer: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, backgroundColor: '#fff', width: '55%' },
  picker: { height: 50, width: '100%' },

  sendButton: { backgroundColor: '#007bff', paddingVertical: 12, borderRadius: 25, alignItems: 'center', marginTop: 16 },
  sendButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

  statusText: { fontSize: 16, color: 'green', fontWeight: 'bold', marginTop: 10, textAlign: 'center' }
});

export default Doorstep_Req;
