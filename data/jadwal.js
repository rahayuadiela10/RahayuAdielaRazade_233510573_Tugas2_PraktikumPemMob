// Data statis jadwal kuliah, sudah dikelompokkan per hari
// Dipakai di halaman Jadwal Mingguan dengan SectionList
// title -> nama hari (jadi section header)
// data -> array kelas di hari itu

const dataJadwal = [
  {
    title: 'Senin',
    data: [
      { id: 'J001', matkul: 'Big Data', ruang: '3C.2.08', jam: '08.45' },
    ],
  },
  {
    title: 'Selasa',
    data: [
      { id: 'J002', matkul: 'Komputasi Awan', ruang: '3C.2.05', jam: '07.00' },
      { id: 'J003', matkul: 'Pemrograman Mobile', ruang: '3C.2.07', jam: '13.00' },
    ],
  },
  {
    title: 'Rabu',
    data: [
      { id: 'J004', matkul: 'Pembelajaran Mesin', ruang: '3A.1.09', jam: '08.45' },
      { id: 'J005', matkul: 'Switching Routing dan Jaringan Nirkabel', ruang: '3C.2.08', jam: '13.00' },
    ],
  },
  {
    title: 'Jumat',
    data: [
      { id: 'J006', matkul: 'Implementasi dan Pengujian Perangkat Lunak', ruang: '3A.1.08', jam: '13.30' },
    ],
  },
];

export default dataJadwal;