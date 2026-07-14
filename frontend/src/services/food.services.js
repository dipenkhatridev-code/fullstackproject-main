import { toast } from "react-hot-toast";
import api from "../api/axiosInstance";

export const createFood = async (data) => {
  try {
    const res = await api.post("/foods/add", data);  
    return res.data;
  } catch (error) {
    console.error("Failed to add food:", error.response);
    const errorMsg = error.response?.data?.message || error.response?.statusText || "Failed to add food";
    toast.error(errorMsg);
    throw error; // Rethrow so the calling component knows it failed
  } 
};

export const getFoods = async () => {
  try {
    const res = await api.get("/foods");  
    return res.data;
  } catch (error) {
    console.error("Error fetching foods:", error.response);
    const errorMsg = error.response?.statusText || "Error fetching foods";
    toast.error(errorMsg);
    throw error;
  } 
};

export const getFood = async (id) => {
  try {
    const res = await api.get(`/foods/${id}`);  
    return res.data;
  } catch (error) {
    console.error("Error fetching food:", error.response);
    const errorMsg = error.response?.statusText || "Error fetching food";
    toast.error(errorMsg);
    throw error;
  } 
};

export const deleteFood = async (id) => {
  try {
    const res = await api.delete(`/foods/${id}`);
    return res.data;
  } catch (error) {
    console.error("Failed to delete food:", error.response);
    const errorMsg = error.response?.statusText || "Failed to delete food";
    toast.error(errorMsg);
    throw error;
  } 
};

export const editFood = async (id, data) => {
  try {
    const res = await api.put(`/foods/${id}`, data);
    console.log(res.data)
    return res.data;
  } catch (error) {
    console.error("Failed to edit food:", error.response);
    const errorMsg = error.response?.statusText || "Failed to edit food";
    toast.error(errorMsg);
    throw error;
  } 
};