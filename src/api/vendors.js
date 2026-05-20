import axiosInstance from './axios';

/**
 * Vendors API Service
 * Reconciled with Postman Collection V2
 */

export const getVendors = async () => {
  try {
    // If there is no specific vendor endpoint, we gracefully fallback
    const response = await axiosInstance.get('/jaram/vendors');
    return response.data;
  } catch (error) {
    console.warn("getVendors failed, returning empty list:", error);
    return { data: [] };
  }
};

export const getVendorById = async (id) => {
  const response = await axiosInstance.get(`/jaram/vendors/${id}`);
  return response.data;
};

export const getVendorReviews = async (id) => {
  const response = await axiosInstance.get(`/jaram/vendors/${id}/reviews`);
  return response.data;
};

export const getCategories = async () => {
  try {
    const response = await axiosInstance.get('/jaram/fetch/categories-all-products');
    return response.data;
  } catch (error) {
    console.warn("getCategories failed, returning empty list:", error);
    return { data: [] };
  }
};
