import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, FAB, Card, Icon } from 'react-native-paper';
import axiosClient from '../api/axiosClient';

const CustomerScreen = ({ navigation }) => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get('/customers');
      setCustomers(res.data);
    } catch (error) {
      console.log('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchCustomers();
    });
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <View style={{ flex: 1 }}>
          <Text style={styles.textRow}>
            <Text style={styles.label}>Customer: </Text>
            <Text style={styles.boldText}>{item.name}</Text>
          </Text>
          <Text style={styles.textRow}>
            <Text style={styles.label}>Phone: </Text>
            <Text style={styles.boldText}>{item.phone}</Text>
          </Text>
          <Text style={styles.textRow}>
            <Text style={styles.label}>Total money: </Text>
            <Text style={styles.priceText}>
              {item.totalSpent ? item.totalSpent.toLocaleString('vi-VN') : 0} ₫
            </Text>
          </Text>
        </View>

        <View style={styles.loyaltyContainer}>
          <Icon source="crown" color="#f15e75" size={24} />
          <Text style={styles.loyaltyText}>{item.loyalty || 'Guest'}</Text>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#f15e75" barStyle="light-content" />

      <SafeAreaView edges={['top']} style={styles.safeHeaderArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Customer</Text>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        <FlatList
          data={customers}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 80 }}
          refreshing={loading}
          onRefresh={fetchCustomers}
          showsVerticalScrollIndicator={false}
        />
      </View>

      <FAB
        icon="plus"
        style={styles.fab}
        color="#fff"
        onPress={() => navigation.navigate('AddCustomer')}
      />
    </View>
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
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  card: {
    marginBottom: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 10,
    elevation: 0,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  textRow: {
    fontSize: 14,
    marginBottom: 4,
  },
  label: {
    color: '#666666',
  },
  boldText: {
    fontWeight: 'bold',
    color: '#333333',
  },
  priceText: {
    color: '#f15e75',
    fontWeight: 'bold',
  },
  loyaltyContainer: {
    alignItems: 'center',
  },
  loyaltyText: {
    color: '#f15e75',
    fontSize: 12,
    marginTop: 2,
    fontWeight: 'bold',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 10,
    bottom: 10,
    backgroundColor: '#f15e75',
    borderRadius: 30,
  },
});

export default CustomerScreen;