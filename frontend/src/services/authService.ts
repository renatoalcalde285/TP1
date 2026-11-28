import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

export const login = async (
  email: string,
  password: string
) => {

  const response = await axios.post(
    `${API_URL}/auth/login`,
    {
      email,
      password
    }
  );

  return response.data;
};

export const getCurrentUser = async () => {

  const token =
    localStorage.getItem("token");

  const response = await axios.get(
    `${API_URL}/auth/me`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return response.data;
};