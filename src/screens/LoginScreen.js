import React, { useState } from 'react';
import { View, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosClient from '../api/axiosClient';

const LoginScreen = ({ navigation }) => {
  const [phone, setPhone] = useState('0373007856');
  const [password, setPassword] = useState('123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!phone || !password) {
      Alert.alert('Lỗi', 'Vui lòng nhập số điện thoại và mật khẩu');
      return;
    }
    try {
      setLoading(true);
      const res = await axiosClient.post('/auth', { phone, password });
      if (res.data && res.data.token) {
        await AsyncStorage.setItem('userToken', res.data.token);
        await AsyncStorage.setItem('userPhone', phone);
        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }],
        });
      } else {
        Alert.alert('Đăng nhập thất bại', 'Sai tài khoản hoặc mật khẩu');
      }
    } catch (error) {
      Alert.alert('Lỗi', error.response?.data?.message || 'Đăng nhập không thành công');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {/* Ô nhập Phone */}
      <TextInput
        placeholder="Phone"
        placeholderTextColor="#9e9e9e"
        value={phone}
        onChangeText={setPhone}
        mode="outlined"
        keyboardType="phone-pad"
        style={styles.input}
        outlineStyle={styles.inputOutline}
        textColor="#000000"
      />

      {/* Ô nhập Password */}
      <View style={styles.passwordWrapper}>
        <TextInput
          placeholder="Password"
          placeholderTextColor="#9e9e9e"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          mode="outlined"
          style={styles.input}
          outlineStyle={styles.inputOutline}
          textColor="#000000"
          right={
            <TextInput.Icon
              icon={showPassword ? "eye" : "eye-off"}
              color="#9e9e9e"
              onPress={() => setShowPassword(!showPassword)}
              forceTextInputFocus={false}
            />
          }
        />
      </View>

      <Button
        mode="contained"
        onPress={handleLogin}
        loading={loading}
        style={styles.button}
        contentStyle={styles.buttonContent}
        labelStyle={styles.buttonText}
        buttonColor="#f15e75" 
      >
        Login
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 52,
    fontWeight: 'bold',
    color: '#f15e75',
    textAlign: 'center',
    marginBottom: 40,
  },
  passwordWrapper: {
    position: 'relative',
  },
  input: {
    marginBottom: 16,
    backgroundColor: '#f0f0f2',
    fontSize: 16,
  },
  inputOutline: {
    borderRadius: 10,
    borderColor: '#e0e0e0',
  },
  button: {
    marginTop: 15,
    borderRadius: 12,
    elevation: 0,
  },
  buttonContent: {
    paddingVertical: 6,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});

export default LoginScreen;