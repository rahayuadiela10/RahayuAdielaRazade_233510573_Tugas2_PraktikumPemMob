import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import RingkasanMatkul from './screens/RingkasanMatkul';
import DaftarPertemuan from './screens/DaftarPertemuan';
import JadwalMingguan from './screens/JadwalMingguan';

const TABS = [
  { key: 'ringkasan', label: 'Ringkasan', icon: 'list-outline', iconActive: 'list', Component: RingkasanMatkul },
  { key: 'pertemuan', label: 'Pertemuan', icon: 'calendar-outline', iconActive: 'calendar', Component: DaftarPertemuan },
  { key: 'jadwal', label: 'Jadwal', icon: 'time-outline', iconActive: 'time', Component: JadwalMingguan },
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

        <SafeAreaView edges={['bottom']} style={styles.tabBarWrapper}>
          <View style={styles.tabBar}>
            {TABS.map((tab) => {
              const isActive = tab.key === activeTab;
              return (
                <TouchableOpacity
                  key={tab.key}
                  style={[styles.tabItem, isActive && styles.tabItemActive]}
                  onPress={() => setActiveTab(tab.key)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={isActive ? tab.iconActive : tab.icon}
                    size={20}
                    color={isActive ? '#3B4CCA' : '#9AA1AC'}
                  />
                  <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </SafeAreaView>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F4F5F7' },
  screenWrapper: { flex: 1 },
  tabBarWrapper: { backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#E2E4E9' },
  tabBar: { flexDirection: 'row', paddingTop: 10, paddingBottom: 6, paddingHorizontal: 12 },
  tabItem: { flex: 1, alignItems: 'center', paddingVertical: 6, borderRadius: 14 },
  tabItemActive: { backgroundColor: '#E7ECFF' },
  tabLabel: { fontSize: 11, color: '#9AA1AC', fontWeight: '500', marginTop: 2 },
  tabLabelActive: { color: '#3B4CCA', fontWeight: '700' },
});