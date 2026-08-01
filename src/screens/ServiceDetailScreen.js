import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { Text, IconButton } from 'react-native-paper';
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import axiosClient from '../api/axiosClient';

const ServiceDetailScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [service, setService] = useState(null);

  const fetchDetail = async () => {
    try {
      const res = await axiosClient.get(`/services/${id}`);
      setService(res.data);
    } catch (error) {
      console.log('Error fetching detail:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchDetail();
    });
    return unsubscribe;
  }, [navigation]);

  const confirmDelete = () => {
    Alert.alert(
      'Warning',
      'Are you sure you want to remove this service? This operation cannot be returned',
      [
        { text: 'DELETE', style: 'destructive', onPress: handleDelete },
        { text: 'CANCEL', style: 'cancel' },
      ]
    );
  };

  const handleDelete = async () => {
    try {
      await axiosClient.delete(`/services/${id}`);
      navigation.goBack();
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể xóa dịch vụ này');
    }
  };

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Menu>
          <MenuTrigger>
            <IconButton icon="dots-vertical" iconColor="#fff" size={24} />
          </MenuTrigger>
          <MenuOptions customStyles={{ optionsContainer: { padding: 5, width: 120 } }}>
            <MenuOption onSelect={() => navigation.navigate('EditService', { service })}>
              <Text style={{ fontSize: 16 }}>Edit</Text>
            </MenuOption>
            <MenuOption onSelect={confirmDelete}>
              <Text style={{ fontSize: 16, color: 'red' }}>Delete</Text>
            </MenuOption>
          </MenuOptions>
        </Menu>
      ),
    });
  }, [navigation, service]);

  if (!service) return null;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  };

  const getCreatorName = () => {
    if (typeof service.createdBy === 'object' && service.createdBy?.name) {
      return service.createdBy.name;
    }
    if (typeof service.user === 'object' && service.user?.name) {
      return service.user.name;
    }
    if (service.user && typeof service.user === 'string' && !service.user.match(/^[0-9a-fA-F]{24}$/)) {
      return service.user;
    }
    if (service.createdBy && typeof service.createdBy === 'string' && !service.createdBy.match(/^[0-9a-fA-F]{24}$/)) {
      return service.createdBy;
    }
    return 'HUYỀN TRINH'; 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        <Text style={styles.bold}>Service name: </Text>
        {service.name}
      </Text>
      
      <Text style={styles.text}>
        <Text style={styles.bold}>Price: </Text>
        {service.price ? service.price.toLocaleString('vi-VN') : 0} ₫
      </Text>
      
      <Text style={styles.text}>
        <Text style={styles.bold}>Creator: </Text>
        {getCreatorName()}
      </Text>
      
      <Text style={styles.text}>
        <Text style={styles.bold}>Time: </Text>
        {formatDate(service.createdAt)}
      </Text>
      
      <Text style={styles.text}>
        <Text style={styles.bold}>Final update: </Text>
        {formatDate(service.updatedAt)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  text: { fontSize: 16, marginBottom: 12 },
  bold: { fontWeight: 'bold' },
});

export default ServiceDetailScreen;