import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import dataPertemuan from '../data/pertemuan';
import { getWarnaMatkul, getIkonMatkul } from '../data/warnaMatkul';

function Header() {
  return (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
      <Text style={styles.listHeaderSub}>Total {dataPertemuan.length} pertemuan · Semester Ganjil</Text>
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

function Empty() {
  return (
    <View style={styles.emptyBox}>
      <Ionicons name="calendar-outline" size={32} color="#C7CBD3" />
      <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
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
        <Text style={styles.title}>
          {item.matkul} — Pertemuan {item.pertemuan}
        </Text>
        <Text style={styles.subtitle}>
          {item.topik} · {item.tanggal}
        </Text>
      </View>
    </View>
  );
}

export default function DaftarPertemuan() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>Daftar Pertemuan</Text>
      </View>

      <FlatList
        data={dataPertemuan}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={Separator}
        ListHeaderComponent={Header}
        ListEmptyComponent={Empty}
        contentContainerStyle={styles.listContent}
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
  listContent: { padding: 16 },
  listHeader: { marginBottom: 12 },
  listHeaderTitle: { fontSize: 15, fontWeight: '700', color: '#1F2430' },
  listHeaderSub: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  separator: { height: 10 },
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
  title: { fontSize: 14, fontWeight: '600', color: '#1F2430', marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#6B7280' },
  emptyBox: { padding: 24, alignItems: 'center' },
  emptyText: { color: '#9AA1AC', fontSize: 13, marginTop: 8 },
});