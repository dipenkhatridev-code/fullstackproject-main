import api from "../api/axiosInstance";

export const signUpUser = async (data) => {
  try {
    const res = await api.post("/users/sign-up", data);

    return res.data;
  } catch (error) {
    console.log(error);
  }
};

export const loginUser = async (data) => {
  const res = await api.post("/users/login", data);
  return res.data;
};

export const logoutUser = async () => {
  const res = await api.post("/users/logout");
  return res.data;
};

export const getUser = async () => {
  const res = await api.get("/users/getme");
  return res.data;
};

export const getUsers = async () => {
  const res = await api.get("/users/");
  return res.data;
};
