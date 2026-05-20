import axiosInstance from './axios';

/**
 * Products API Service
 * Reconciled with Postman Collection V2
 */

export const getProducts = async () => {
  try {
    const response = await axiosInstance.get('/jaram/fetch/product');
    return response.data;
  } catch (error) {
    console.warn("getProducts failed, returning empty list:", error);
    return { data: [] };
  }
};

export const getProductById = async (id) => {
  const response = await axiosInstance.get(`/jaram/fetch/product/${id}`);
  return response.data;
};

export const searchAdvertisements = async () => {
  try {
    const response = await axiosInstance.get('/jaram/advertisements');
    return response.data;
  } catch (error) {
    console.warn("searchAdvertisements failed, returning empty list:", error);
    return { data: [] };
  }
};
