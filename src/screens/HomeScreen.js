import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, IconButton } from 'react-native-paper';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialIcons';
import axiosClient from '../api/axiosClient';

const Tab = createBottomTabNavigator();

const MainHomeScreen = ({ navigation }) => {
  const [services, setServices] = useState([]);

  const fetchServices = async () => {
    try {
      const res = await axiosClient.get('/services');
      setServices(res.data);
    } catch (error) {
      console.log('Error fetching services:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchServices();
    });
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => navigation.navigate('ServiceDetail', { id: item._id })}
    >
      <Text style={styles.serviceName} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.price}>
        {item.price ? item.price.toLocaleString('vi-VN') : 0} ₫
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#f15e75" barStyle="light-content" />

      <SafeAreaView edges={['top']} style={styles.safeHeaderArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>HUYỀN TRINH</Text>
          <IconButton icon="account-circle" iconColor="#ffffff" size={28} />
        </View>
      </SafeAreaView>

      <View style={styles.logoContainer}>
        <Text style={styles.logoTextMain}>KAMI SPA</Text>
      </View>

      <View style={styles.titleRow}>
        <Text style={styles.sectionTitle}>Danh sách dịch vụ</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddService')}
        >
          <Text style={styles.addPlus}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={services}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const DummyScreen = ({ name }) => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <Text style={{ fontSize: 18 }}>{name}</Text>
  </View>
);

const HomeScreen = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#f15e75', 
        tabBarInactiveTintColor: '#8e8e93',
        tabBarStyle: { height: 60, paddingBottom: 8 },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={MainHomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color }) => <Icon name="home" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Transaction"
        children={() => <DummyScreen name="Transaction Screen" />}
        options={{
          tabBarLabel: 'Transaction',
          tabBarIcon: ({ color }) => <Icon name="attach-money" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Customer"
        children={() => <DummyScreen name="Customer Screen" />}
        options={{
          tabBarLabel: 'Customer',
          tabBarIcon: ({ color }) => <Icon name="people" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="Setting"
        children={() => <DummyScreen name="Setting Screen" />}
        options={{
          tabBarLabel: 'Setting',
          tabBarIcon: ({ color }) => <Icon name="settings" size={24} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  safeHeaderArea: {
    backgroundColor: '#f15e75',
  },
  header: {
    backgroundColor: '#f15e75',
    paddingHorizontal: 15,
    paddingVertical: 4,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoContainer: {
    alignItems: 'center',
    marginVertical: 15,
  },
  logoTextMain: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#f15e75',
    letterSpacing: 1.5,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f15e75',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPlus: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: -2,
  },
  list: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 16,
    marginBottom: 12,
  },
  serviceName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000000',
    flex: 1,
    marginRight: 10,
  },
  price: {
    fontSize: 14,
    color: '#333333',
  },
});

export default HomeScreen;