import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';
import axiosClient from '../api/axiosClient';

const AddServiceScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!name || !price) {
      Alert.alert('Cảnh báo', 'Vui lòng nhập tên dịch vụ và giá');
      return;
    }
    try {
      setLoading(true);
      await axiosClient.post('/services', { name, price: Number(price) });
      Alert.alert('Thành công', 'Thêm dịch vụ thành công!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể thêm dịch vụ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Service name *</Text>
      <TextInput
        placeholder="Input a service name"
        value={name}
        onChangeText={setName}
        mode="outlined"
        style={styles.input}
        outlineColor="#e0e0e0"
        activeOutlineColor="#f15e75"
      />
      
      <Text style={styles.label}>Price *</Text>
      <TextInput
        placeholder="0"
        value={price}
        onChangeText={setPrice}
        keyboardType="numeric"
        mode="outlined"
        style={styles.input}
        outlineColor="#e0e0e0"
        activeOutlineColor="#f15e75" 
      />
      
      <Button
        mode="contained"
        onPress={handleAdd}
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
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#ffffff' 
  },
  label: { 
    fontSize: 14, 
    fontWeight: 'bold', 
    marginTop: 10, 
    marginBottom: 5,
    color: '#000000'
  },
  input: { 
    marginBottom: 15, 
    backgroundColor: '#f0f0f2' 
  },
  button: { 
    marginTop: 20, 
    paddingVertical: 5,
    borderRadius: 12, 
    elevation: 0
  },
});

export default AddServiceScreen;