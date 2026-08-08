import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import axiosClient from '../api/axiosClient';

const AddCustomerScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddCustomer = async () => {
    if (!name || !phone) {
      Alert.alert('Lỗi', 'Không được để trống tên và số điện thoại');
      return;
    }
    try {
      setLoading(true);
      await axiosClient.post('/customers', { name, phone });
      Alert.alert('Thành công', 'Thêm khách hàng thành công!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Lỗi', 'Thêm khách hàng thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Customer name *</Text>
      <TextInput
        placeholder="Input your customer's name"
        value={name}
        onChangeText={setName}
        mode="outlined"
        style={styles.input}
        outlineColor="#e0e0e0"
        activeOutlineColor="#f15e75"
      />

      <Text style={styles.label}>Phone *</Text>
      <TextInput
        placeholder="Input phone number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        mode="outlined"
        style={styles.input}
        outlineColor="#e0e0e0"
        activeOutlineColor="#f15e75"
      />

      <Button
        mode="contained"
        onPress={handleAddCustomer}
        loading={loading}
        buttonColor="#f15e75"
        style={styles.button}
      >
        Add
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 14, fontWeight: 'bold', marginTop: 10, marginBottom: 5 },
  input: { marginBottom: 15, backgroundColor: '#f0f0f2' },
  button: { marginTop: 20, paddingVertical: 5, borderRadius: 12 },
});

export default AddCustomerScreen;