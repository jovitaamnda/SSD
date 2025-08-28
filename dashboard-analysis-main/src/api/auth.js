import axios from 'axios';

export const login = async () => {
  try {
    // Kirim request ke server Express.js
    const response = await axios.post(
      'http://localhost:8079/api/auth/login',
      {
        login: 'api_login',
        password: 'test123',
      },
      { withCredentials: true }, // Jika ingin mengirim cookies
    );

    console.log('Login response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Login error:', error.message);
    throw error;
  }
};
