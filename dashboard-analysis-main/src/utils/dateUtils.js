// Fungsi untuk mengonversi format tanggal "DD/MM/YYYY HH:MM:SS" ke objek Date yang valid
export const parseDate = (dateString) => {
  if (!dateString) return new Date(); // Jika kosong, gunakan tanggal hari ini sebagai default
  const parts = dateString.split(' ');
  if (parts.length < 2) return new Date(); // Jika tidak ada waktu, gunakan default

  const [day, month, year] = parts[0].split('/'); // Ambil bagian tanggal
  const time = parts[1]; // Ambil bagian waktu
  return new Date(`${year}-${month}-${day}T${time}Z`); // Format yang valid untuk JavaScript
};
