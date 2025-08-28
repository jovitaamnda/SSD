import axios from 'axios';

// Fungsi untuk mengambil data budget
export const fetchProjectBudget = async (departmentId) => {
  try {
    // Mengirimkan GET request dengan parameter query department_id
    const response = await axios.get('http://localhost:5000/budget', {
      params: { department_id: departmentId }, // Kirimkan department_id sebagai query parameter
    });

    // Cek apakah status respons adalah sukses (2xx)
    if (response.status >= 200 && response.status < 300) {
      return response.data; // Mengembalikan data yang diterima dari backend
    } else {
      // Tangani jika status kode bukan 2xx
      throw new Error(`Unexpected response status: ${response.status}`);
    }
  } catch (error) {
    console.error('Error fetching project budget:', error.message);
    throw error; // Melemparkan error untuk penanganan di komponen frontend
  }
};
