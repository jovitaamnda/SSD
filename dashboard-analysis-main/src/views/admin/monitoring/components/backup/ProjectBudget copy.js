import React, { useState } from 'react';
import { fetchProjectBudget } from 'api/projectBudget'; // Impor fungsi untuk fetch budget

const ProjectBudget = () => {
  const [data, setData] = useState(null); // State untuk menyimpan data budget
  const [loading, setLoading] = useState(false); // State untuk menangani loading
  const [error, setError] = useState(null); // State untuk menangani error

  // Fungsi untuk mengambil data budget berdasarkan departmentId
  const handleFetchBudget = async () => {
    setLoading(true); // Set loading menjadi true ketika fetch dimulai
    setError(null); // Reset error sebelum fetch dimulai

    try {
      const budgetData = await fetchProjectBudget(28); // Mengambil data dengan departmentId 28
      setData(budgetData); // Simpan data yang diterima ke state
    } catch (err) {
      setError('Error fetching project budget'); // Menangani error jika terjadi kesalahan
    } finally {
      setLoading(false); // Set loading menjadi false setelah fetch selesai
    }
  };

  return (
    <div>
      <h1>Project Budget</h1>
      <button onClick={handleFetchBudget} disabled={loading}>
        {loading ? 'Loading...' : 'Fetch Budget'}{' '}
        {/* Tampilkan loading atau teks biasa */}
      </button>

      {/* Tampilkan error jika ada */}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Tampilkan data jika ada */}
      {data && (
        <div>
          <h2>Budget Details:</h2>
          <pre>{JSON.stringify(data, null, 2)}</pre>{' '}
          {/* Menampilkan data dalam format JSON */}
        </div>
      )}
    </div>
  );
};

export default ProjectBudget;
