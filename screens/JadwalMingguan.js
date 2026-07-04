import React from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import dataJadwal from '../data/jadwal';
import { getWarnaMatkul, getIkonMatkul } from '../data/warnaMatkul';

const NAMA_HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function getHariIniIndonesia() {
  return NAMA_HARI[new Date().getDay()];
}

function renderSectionHeader({ section }) {
  const hariIni = getHariIniIndonesia();
  const isHariIni = section.title === hariIni;

  return (
    <View style={[styles.sectionHeader, isHariIni && styles.sectionHeaderToday]}>
      <Text style={[styles.sectionHeaderText, isHariIni && styles.sectionHeaderTextToday]}>
        {section.title}
      </Text>
      {isHariIni && (
        <View style={styles.todayBadge}>
          <Text style={styles.todayBadgeText}>Hari Ini</Text>
        </View>
      )}
    </View>
  );
}

function renderItem({ item }) {
  const warna = getWarnaMatkul(item.matkul);
  return (
    <View style={styles.card}>
      <View style={[styles.avatar, { backgroundColor: `${warna}20` }]}>
        <Ionicons name={getIkonMatkul(item.matkul)} size={20} color={warna} />
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.matkul}>{item.matkul}</Text>
        <Text style={styles.detail}>
          {item.ruang} · Pukul {item.jam}
        </Text>
      </View>
    </View>
  );
}

export default function JadwalMingguan() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>Jadwal Mingguan</Text>
      </View>

      <SectionList
        sections={dataJadwal}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={<Text style={styles.pageLabel}>Jadwal Kuliah Mingguan</Text>}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F5F7' },
  topBar: {
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E4E9',
    backgroundColor: '#FFFFFF',
  },
  topBarTitle: { fontSize: 16, fontWeight: '600', color: '#1F2430' },
  listContent: { padding: 16, paddingBottom: 32 },
  pageLabel: { fontSize: 15, fontWeight: '700', color: '#1F2430', marginBottom: 12 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#E7ECFF',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 14,
    marginBottom: 8,
  },
  sectionHeaderToday: { backgroundColor: '#3B4CCA' },
  sectionHeaderText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#3B4CCA',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionHeaderTextToday: { color: '#FFFFFF' },
  todayBadge: { backgroundColor: '#FFFFFF', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 999 },
  todayBadgeText: { fontSize: 10, fontWeight: '700', color: '#3B4CCA' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    shadowColor: '#1F2430',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cardBody: { flex: 1 },
  matkul: { fontSize: 14, fontWeight: '600', color: '#1F2430', marginBottom: 4 },
  detail: { fontSize: 13, color: '#6B7280' },
});