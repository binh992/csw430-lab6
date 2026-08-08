import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Text } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SettingScreen = ({ navigation }) => {
  const handleLogout = async () => {
    await AsyncStorage.removeItem('userToken');
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#f15e75" barStyle="light-content" />

      <SafeAreaView edges={['top']} style={styles.safeHeaderArea}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Setting</Text>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        <Button
          mode="contained"
          onPress={handleLogout}
          buttonColor="#f15e75"
          style={styles.button}
          labelStyle={styles.buttonLabel}
        >
          Logout
        </Button>
      </View>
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
    paddingHorizontal: 15,
    paddingTop: 15,
    backgroundColor: '#ffffff',
  },
  button: {
    borderRadius: 8,
    paddingVertical: 2,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
  },
});

export default SettingScreen;