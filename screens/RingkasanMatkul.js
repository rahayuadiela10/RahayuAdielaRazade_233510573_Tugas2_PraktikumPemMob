import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import dataMatkul from '../data/matkul';
import { getWarnaMatkul, getIkonMatkul } from '../data/warnaMatkul';

export default function RingkasanMatkul() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
        <Text style={styles.headerSubtitle}>{dataMatkul.length} mata kuliah semester ini</Text>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

        {dataMatkul.map((item) => {
          const warna = getWarnaMatkul(item.nama);
          return (
            <View key={item.id} style={styles.card}>
              <View style={[styles.avatar, { backgroundColor: `${warna}20` }]}>
                <Ionicons name={getIkonMatkul(item.nama)} size={22} color={warna} />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.namaMatkul}>{item.nama}</Text>
                <Text style={styles.detail}>
                  {item.kode} · {item.sks} SKS · Kelas {item.kelas}
                </Text>
                <Text style={styles.dosen}>{item.dosen}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F5F7' },
  header: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E4E9',
    backgroundColor: '#FFFFFF',
  },
  headerTitle: { fontSize: 20, fontWeight: '700', color: '#1F2430', textAlign: 'center' },
  headerSubtitle: { fontSize: 12, color: '#9AA1AC', textAlign: 'center', marginTop: 2 },
  container: { flex: 1 },
  scrollContent: { padding: 16, paddingBottom: 24 },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: '#1F2430', marginBottom: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#1F2430',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  cardBody: { flex: 1 },
  namaMatkul: { fontSize: 15, fontWeight: '600', color: '#1F2430', marginBottom: 4 },
  detail: { fontSize: 13, color: '#6B7280' },
  dosen: { fontSize: 12, color: '#8A8F99', marginTop: 2 },
});