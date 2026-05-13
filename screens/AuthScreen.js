import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ImageBackground } from 'react-native';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/userSlice';

const BASE_URL = 'http://10.0.2.2:3000';

const AuthScreen = () => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const clearForm = () => {
    setName('');
    setEmail('');
    setPassword('');
  };

  const handleSignUp = async () => {
    try {
      const response = await fetch(`${BASE_URL}/users/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const json = await response.json();
 	console.log('Signup response:', JSON.stringify(json));
      if (response.ok) {
        dispatch(setUser({ user: { id: json.id, name: json.name, email: json.email }, token: json.token }));
      } else {
        Alert.alert('Sign Up Failed', json.message || 'Please check your details');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not connect to server');
    }
  };

const handleSignIn = async () => {
  try {
    const response = await fetch(`${BASE_URL}/users/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const json = await response.json();
    console.log('SignIn response:', JSON.stringify(json));
    if (response.ok) {
      dispatch(setUser({ user: { id: json.id, name: json.name, email: json.email }, token: json.token }));
    } else {
      Alert.alert('Sign In Failed', json.message || 'Invalid email or password');
    }
  } catch (error) {
    Alert.alert('Error', 'Could not connect to server');
  }
};

  return (
    <ImageBackground
    source={require('../image/login.jpg')}
    style={styles.background}
    imageStyle={{ opacity: 0.5 }}
    resizeMode="cover"
  >
    <View style={styles.container}>
      <Text style={styles.title}>
        {isSignIn ? 'Sign in with your email and password' : 'Sign up a new user'}
      </Text>
      {!isSignIn && (
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
      )}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.clearButton} onPress={clearForm}>
          <Text style={styles.clearButtonText}>Clear</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={isSignIn ? handleSignIn : handleSignUp}
        >
          <Text style={styles.submitButtonText}>{isSignIn ? 'Sign In' : 'Sign Up'}</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity onPress={() => setIsSignIn(!isSignIn)}>
        <Text style={styles.toggleText}>
          {isSignIn ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
        </Text>
      </TouchableOpacity>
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
  title: { 
  fontSize: 20, 
  fontWeight: 'bold', 
  marginBottom: 20, 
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
  justifyContent: 'space-between', 
  marginBottom: 20 
},
  clearButton: { 
  backgroundColor: '#ccc', 
  padding: 15, 
  borderRadius: 8, 
  flex: 1, 
  marginRight: 10
 },
  clearButtonText: { 
  textAlign: 'center', 
  fontSize: 16 
},
  submitButton: { 
  backgroundColor: '#0000ff', 
  padding: 15, 
  borderRadius: 8, 
  flex: 1 
},
  submitButtonText: { 
  color: 'white', 
  textAlign: 'center', 
  fontSize: 16 
},
  toggleText: { 
  textAlign: 'center', 
  color: '#0000ff', 
  fontSize: 14 
},
background: {
   flex: 1,
   width: '100%',
   height: '100%'
},
});

export default AuthScreen; 
