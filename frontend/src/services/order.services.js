import api from "../api/axiosInstance";

export const createOrder = async (data) => {
  try {
    const res = await api.post("/orders/create", data);
    return res.data;
  } catch (error) {
    console.log("Failed to create order:", error.response);
  }
};

export const getOrder = async (id) => {
  try {
    const res = await api.get(`/orders/${id}`);
    return res.data;
  } catch (error) {
    console.log("Failed to fetch order:", error);
  }
};

export const getOrders = async () => {
  try {
    const res = await api.get(`/orders/`);
    return res.data;
  } catch (error) {
    console.log("Failed to fetch order:", error);
  }
};