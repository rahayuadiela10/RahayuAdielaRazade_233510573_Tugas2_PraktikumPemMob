import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import dataMatkul from '../data/matkul';
import { getWarnaMatkul } from '../data/warnaMatkul';

export default function RingkasanMatkul() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Jadwal Kuliah</Text>
      </View>

      <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.sectionLabel}>Mata Kuliah Semester Ini</Text>

        {dataMatkul.map((item) => (
          <View
            key={item.id}
            style={[styles.card, { borderLeftColor: getWarnaMatkul(item.nama), borderLeftWidth: 5 }]}
          >
            <Text style={styles.namaMatkul}>{item.nama}</Text>
            <Text style={styles.detail}>
              {item.kode} · {item.sks} SKS · Kelas {item.kelas}
            </Text>
            <Text style={styles.dosen}>{item.dosen}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F4F5F7' },
  header: {
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E4E9',
    backgroundColor: '#FFFFFF',
  },
  headerTitle: { fontSize: 16, fontWeight: '600', color: '#1F2430' },
  container: { flex: 1 },
  scrollContent: { padding: 16 },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: '#1F2430', marginBottom: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E9EBEF',
  },
  namaMatkul: { fontSize: 15, fontWeight: '600', color: '#1F2430', marginBottom: 4 },
  detail: { fontSize: 13, color: '#6B7280' },
  dosen: { fontSize: 12, color: '#8A8F99', marginTop: 2 },
});