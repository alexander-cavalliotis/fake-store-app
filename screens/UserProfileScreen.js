import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, Modal, TextInput, ImageBackground } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { clearUser, setUser } from '../store/userSlice';
import { clearCart } from '../store/cartSlice';

const BASE_URL = 'http://10.0.2.2:3000';

const UserProfileScreen = () => {
  const dispatch = useDispatch();
  const { userInfo, token } = useSelector(state => state.user);
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState(userInfo?.name || '');
  const [password, setPassword] = useState('');

  const handleSignOut = () => {
    dispatch(clearUser());
    dispatch(clearCart());
  };

  const handleUpdate = async () => {
    try {
      const response = await fetch(`${BASE_URL}/users/update`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ name, password }),
      });
      const json = await response.json();
      if (response.ok) {
        console.log('Update response:', JSON.stringify(json));
          dispatch(setUser({ 
    	   user: { 
    	     ...userInfo,  
     	     name: name, 
    	  }, 
    	  token 
        }));
        setModalVisible(false);
        Alert.alert('Success', 'Profile updated successfully');
      } else {
        Alert.alert('Update Failed', json.message || 'Please check your details');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not connect to server');
    }
  };

  return (
  <ImageBackground
    source={require('../image/signed.jpg')}
    imageStyle={{ opacity: 0.3 }}
    style={styles.background}
    resizeMode="cover"
  >
    <View style={styles.container}>
    <View style={styles.box}>
    <Text style={styles.label}>Name: {userInfo?.name}</Text>
    </View>
    <View style={styles.box}>
      <Text style={styles.label}>Email: {userInfo?.email}</Text>
     </View>
      <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
        <Text style={styles.buttonText}>Update</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Update Profile</Text>
            <TextInput
              style={styles.input}
              placeholder="Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="New Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.confirmButton} onPress={handleUpdate}>
                <Text style={styles.buttonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { 
  flex: 1, 
  padding: 20, 
  justifyContent: 'center'
},
  label: { 
  fontSize: 18, 
  marginBottom: 15,
  color: 'white' 
},
  button: { 
  backgroundColor: '#0000ff', 
  padding: 15, 
  borderRadius: 8, 
  marginBottom: 10 
},
  signOutButton: { 
  backgroundColor: 'red', 
  padding: 15, 
  borderRadius: 8 
},
  buttonText: { 
  color: 'white', 
  textAlign: 'center', 
  fontSize: 16 
},
  modalOverlay: { 
  flex: 1,
  justifyContent: 'center', 
  alignItems: 'center', 
  backgroundColor: 'rgba(0,0,0,0.5)' 
},
  modalContent: { 
  backgroundColor: 'white', 
  padding: 20, 
  borderRadius: 8, 
  width: '80%' 
},
  modalTitle: { 
  fontSize: 20, 
  fontWeight: 'bold', 
  marginBottom: 15, 
  textAlign: 'center'
},
  input: { 
  borderWidth: 1, 
  borderColor: '#ccc', 
  borderRadius: 8, 
  padding: 10, 
  marginBottom: 15 
},
  buttonRow: { 
  flexDirection: 'row', 
  justifyContent: 'space-between' 
},
  cancelButton: { 
  backgroundColor: '#ccc', 
  padding: 15, 
  borderRadius: 8, 
  flex: 1, 
  marginRight: 10 
},
  cancelText: { 
  textAlign: 'center', 
  fontSize: 16 
},
  confirmButton: { 
  backgroundColor: '#0000ff', 
  padding: 15, 
  borderRadius: 8, 
  flex: 1 
},
background: {
   flex: 1,
   width: '100%',
   height: '100%'
},
  box: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 5,
    borderRadius: 40,
    marginBottom: 10,
  },
});

export default UserProfileScreen; 
