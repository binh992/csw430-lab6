import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, Card, FAB } from 'react-native-paper';
import axiosClient from '../api/axiosClient';

const TransactionScreen = ({ navigation }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get('/transactions');
      setTransactions(res.data);
    } catch (error) {
      console.log('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      fetchTransactions();
    });
    return unsubscribe;
  }, [navigation]);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate('TransactionDetail', { id: item._id })}
    >
      <Card style={styles.card}>
        <Card.Content style={styles.cardContent}>
          <View style={styles.leftContainer}>
            <View style={styles.headerRow}>
              <Text style={styles.codeText}>
                {item.id} - {formatDate(item.createdAt)}
              </Text>
              {item.status === 'cancelled' && (
                <Text style={styles.cancelledStatus}> - Cancelled</Text>
              )}
            </View>

            {item.services?.map((s, idx) => (
              <Text key={idx} style={styles.serviceText} numberOfLines={1}>
                - {s.name}
              </Text>
            ))}

            <Text style={styles.customerText}>
              Customer: {item.customer?.name || ''}
            </Text>
          </View>

          <View style={styles.rightContainer}>
            <Text style={styles.priceText}>
              {item.price ? item.price.toLocaleString('vi-VN') : 0} ₫
            </Text>
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#f15e75" barStyle="light-content" />

      <SafeAreaView edges={['top']} style={styles.safeHeaderArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Transaction</Text>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        <FlatList
          data={transactions}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 80 }}
          refreshing={loading}
          onRefresh={fetchTransactions}
          showsVerticalScrollIndicator={false}
        />
      </View>

      <FAB
        icon="plus"
        style={styles.fab}
        color="#fff"
        onPress={() => {}}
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
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  leftContainer: {
    flex: 1,
    paddingRight: 10,
  },
  rightContainer: {
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  codeText: {
    fontWeight: 'bold',
    fontSize: 13,
    color: '#000000',
  },
  cancelledStatus: {
    color: 'red',
    fontWeight: 'bold',
    fontSize: 13,
  },
  serviceText: {
    color: '#333333',
    fontSize: 13,
    marginBottom: 3,
  },
  customerText: {
    color: '#888888',
    fontSize: 13,
    marginTop: 4,
  },
  priceText: {
    color: '#f15e75',
    fontWeight: 'bold',
    fontSize: 14,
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

export default TransactionScreen;