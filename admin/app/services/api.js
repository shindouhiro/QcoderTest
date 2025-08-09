import { getApiUrl } from '../config/env';

// 获取所有产品
export const fetchProducts = async () => {
  try {
    const response = await fetch(getApiUrl('/products'));
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    return result.success ? result.data : [];
  } catch (error) {
    console.error('获取产品列表失败:', error);
    throw error;
  }
};

// 根据ID获取产品
export const fetchProductById = async (id) => {
  try {
    const response = await fetch(getApiUrl(`/products/${id}`));
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    return result.success ? result.data : null;
  } catch (error) {
    console.error('获取产品详情失败:', error);
    throw error;
  }
};

// 创建新产品
export const createProduct = async (productData) => {
  try {
    const response = await fetch(getApiUrl('/products'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productData),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || '创建产品失败');
    }
    return result.data;
  } catch (error) {
    console.error('创建产品失败:', error);
    throw error;
  }
};

// 更新产品
export const updateProduct = async (id, productData) => {
  try {
    const response = await fetch(getApiUrl(`/products/${id}`), {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productData),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || '更新产品失败');
    }
    return result;
  } catch (error) {
    console.error('更新产品失败:', error);
    throw error;
  }
};

// 删除产品
export const deleteProduct = async (id) => {
  try {
    const response = await fetch(getApiUrl(`/products/${id}`), {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const result = await response.json();
    if (!result.success) {
      throw new Error(result.message || '删除产品失败');
    }
    return result;
  } catch (error) {
    console.error('删除产品失败:', error);
    throw error;
  }
};
