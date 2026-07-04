const warnaMatkul = {
  'Big Data': '#3B82F6',
  'Implementasi dan Pengujian Perangkat Lunak': '#F97316',
  'Kerja Praktek': '#9CA3AF',
  'Komputasi Awan': '#06B6D4',
  'Pembelajaran Mesin': '#8B5CF6',
  'Pemrograman Mobile': '#22C55E',
  'Switching Routing dan Jaringan Nirkabel': '#EF4444',
};

const ikonMatkul = {
  'Big Data': 'server-outline',
  'Implementasi dan Pengujian Perangkat Lunak': 'checkmark-done-outline',
  'Kerja Praktek': 'briefcase-outline',
  'Komputasi Awan': 'cloud-outline',
  'Pembelajaran Mesin': 'hardware-chip-outline',
  'Pemrograman Mobile': 'phone-portrait-outline',
  'Switching Routing dan Jaringan Nirkabel': 'git-network-outline',
};

export function getWarnaMatkul(namaMatkul) {
  return warnaMatkul[namaMatkul] || '#9AA1AC';
}

export function getIkonMatkul(namaMatkul) {
  return ikonMatkul[namaMatkul] || 'book-outline';
}

export default warnaMatkul;