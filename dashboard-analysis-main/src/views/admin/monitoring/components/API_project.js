import React, { useState } from 'react';
import axios from 'axios';

const ProjectBudget = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loginAndFetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      // Login untuk mendapatkan cookie
      const loginResponse = await axios.post(
        'http://103.150.88.38:8079/api/auth/login',
        {
          login: 'api_login',
          password: 'test123',
        },
        {
          withCredentials: true,
        },
      );

      if (loginResponse.status === 200) {
        console.log('Login berhasil.');

        // Setelah login, akses endpoint data dengan cookie
        const dataResponse = await axios.get(
          'http://103.150.88.38:8079/api/get/project-budget?department_id=28',
          {
            withCredentials: true, // Pastikan cookie dikirim pada permintaan ini
          },
        );

        setData(dataResponse.data); // Simpan data ke state
      } else {
        throw new Error('Gagal login, status bukan 200');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Project Budget</h1>
      <button onClick={loginAndFetchData}>Fetch Project Budget</button>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {data && (
        <div>
          <h2>Data:</h2>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

export default ProjectBudget;