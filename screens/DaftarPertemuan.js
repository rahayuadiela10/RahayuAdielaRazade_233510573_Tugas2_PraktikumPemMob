import { getWarnaMatkul } from '../data/warnaMatkul';
import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import dataPertemuan from '../data/pertemuan';

// ListHeaderComponent -> judul halaman di atas daftar
function Header() {
  return (
    <View style={styles.listHeader}>
      <Text style={styles.listHeaderTitle}>Daftar Pertemuan</Text>
      <Text style={styles.listHeaderSub}>
        Total {dataPertemuan.length} pertemuan · Semester Ganjil
      </Text>
    </View>
  );
}

// ItemSeparatorComponent -> garis pemisah antar item
function Separator() {
  return <View style={styles.separator} />;
}

// ListEmptyComponent -> tampil kalau data pertemuan kosong
function Empty() {
  return (
    <View style={styles.emptyBox}>
      <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
    </View>
  );
}

function renderItem({ item }) {
  return (
    <View style={[styles.card, { borderLeftColor: getWarnaMatkul(item.matkul), borderLeftWidth: 5 }]}>
      <Text style={styles.title}>
        {item.matkul} — Pertemuan {item.pertemuan}
      </Text>
      <Text style={styles.subtitle}>
        {item.topik} · {item.tanggal}
      </Text>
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
        // keyExtractor -> key unik per item pertemuan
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
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F5F7',
  },
  topBar: {
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E4E9',
    backgroundColor: '#FFFFFF',
  },
  topBarTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2430',
  },
  listContent: {
    padding: 16,
  },
  listHeader: {
    marginBottom: 12,
  },
  listHeaderTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1F2430',
  },
  listHeaderSub: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 2,
  },
  separator: {
    height: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E9EBEF',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2430',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  emptyBox: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    color: '#9AA1AC',
    fontSize: 13,
  },
});
