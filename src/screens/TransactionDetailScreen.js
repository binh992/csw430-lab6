import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Menu } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import axiosClient from '../api/axiosClient';

const TransactionDetailScreen = ({ route, navigation }) => {
  const { id } = route.params;
  const [transaction, setTransaction] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await axiosClient.get(`/transactions/${id}`);
        setTransaction(res.data);
      } catch (error) {
        console.log('Error fetching transaction detail:', error);
      }
    };
    fetchDetail();
  }, [id]);

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Menu
          visible={menuVisible}
          onDismiss={() => setMenuVisible(false)}
          anchor={
            <TouchableOpacity
              style={{ marginRight: 10 }}
              onPress={() => setMenuVisible(true)}
            >
              <Icon name="dots-vertical" size={24} color="#ffffff" />
            </TouchableOpacity>
          }
        >
          <Menu.Item onPress={handleCancelTransaction} title="Cancel transaction" />
        </Menu>
      ),
    });
  }, [navigation, menuVisible, id]);

  if (!transaction) return null;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  };

  const handleCancelTransaction = async () => {
    setMenuVisible(false);
    try {
      await axiosClient.delete(`/transactions/${id}`);
      navigation.goBack();
    } catch (error) {
      console.log('Error cancelling transaction:', error);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>General information</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Transaction code</Text>
            <Text style={styles.boldVal}>{transaction.id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Customer</Text>
            <Text style={styles.boldVal}>
              {transaction.customer?.name} - {transaction.customer?.phone}
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Creation time</Text>
            <Text style={styles.boldVal}>{formatDate(transaction.createdAt)}</Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Services list</Text>
          {transaction.services?.map((item, index) => (
            <View key={index} style={styles.serviceRow}>
              <Text style={styles.serviceName}>{item.name}</Text>
              <Text style={styles.qtyText}>x{item.quantity || 1}</Text>
              <Text style={styles.servicePrice}>
                {(item.price * (item.quantity || 1)).toLocaleString('vi-VN')} ₫
              </Text>
            </View>
          ))}
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.label}>Total</Text>
            <Text style={styles.boldVal}>
              {transaction.priceBeforePromotion
                ? transaction.priceBeforePromotion.toLocaleString('vi-VN')
                : 0}{' '}
              ₫
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>Cost</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Amount of money</Text>
            <Text style={styles.boldVal}>
              {transaction.priceBeforePromotion
                ? transaction.priceBeforePromotion.toLocaleString('vi-VN')
                : 0}{' '}
              ₫
            </Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Discount</Text>
            <Text style={styles.boldVal}>
              -
              {(
                (transaction.priceBeforePromotion || 0) - (transaction.price || 0)
              ).toLocaleString('vi-VN')}{' '}
              ₫
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.totalRow}>
            <Text style={styles.boldLabel}>Total payment</Text>
            <Text style={styles.totalPrice}>
              {transaction.price ? transaction.price.toLocaleString('vi-VN') : 0} ₫
            </Text>
          </View>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 12,
  },
  card: {
    marginBottom: 12,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    elevation: 0,
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  sectionTitle: {
    fontSize: 14,
    color: '#f15e75',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    color: '#777777',
    fontSize: 13,
  },
  boldLabel: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#000000',
  },
  boldVal: {
    fontWeight: 'bold',
    color: '#000000',
    fontSize: 13,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  serviceName: {
    flex: 1,
    color: '#000000',
    fontSize: 13,
    paddingRight: 8,
  },
  qtyText: {
    width: 35,
    color: '#888888',
    fontSize: 13,
    textAlign: 'center',
  },
  servicePrice: {
    width: 90,
    fontWeight: 'bold',
    textAlign: 'right',
    fontSize: 13,
    color: '#000000',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginVertical: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  totalPrice: {
    color: '#f15e75',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default TransactionDetailScreen;