import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import RingkasanMatkul from './screens/RingkasanMatkul';
import DaftarPertemuan from './screens/DaftarPertemuan';
import JadwalMingguan from './screens/JadwalMingguan';

const TABS = [
  { key: 'ringkasan', label: 'Ringkasan', Component: RingkasanMatkul },
  { key: 'pertemuan', label: 'Pertemuan', Component: DaftarPertemuan },
  { key: 'jadwal', label: 'Jadwal', Component: JadwalMingguan },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('ringkasan');

  const ActiveScreen = TABS.find((t) => t.key === activeTab).Component;

  return (
    <SafeAreaProvider>
      <View style={styles.root}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.screenWrapper}>
          <ActiveScreen />
        </View>

        <View style={styles.tabBar}>
          {TABS.map((tab) => {
            const isActive = tab.key === activeTab;
            return (
              <TouchableOpacity
                key={tab.key}
                style={styles.tabItem}
                onPress={() => setActiveTab(tab.key)}
                activeOpacity={0.7}
              >
                <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                  {tab.label}
                </Text>
                {isActive && <View style={styles.tabIndicator} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },
  screenWrapper: {
    flex: 1,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#E2E4E9',
    backgroundColor: '#FFFFFF',
    paddingBottom: 18,
    paddingTop: 10,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 13,
    color: '#9AA1AC',
    fontWeight: '500',
  },
  tabLabelActive: {
    color: '#3B4CCA',
    fontWeight: '700',
  },
  tabIndicator: {
    marginTop: 4,
    width: 20,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#3B4CCA',
  },
});