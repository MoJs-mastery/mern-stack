import { create } from 'zustand';

const API_URL = 'http://localhost:5000/api';

const useProductStore = create((set) => ({
    products: [],
    selectedProduct: null,
    loading: false,
    error: null,

    // Fetch all products
    fetchProducts: async () => {
        set({ loading: true, error: null });
        try {
            const response = await fetch(`${API_URL}/products`);
            if (!response.ok) throw new Error('Failed to fetch products');
            const data = await response.json();
            set({ products: data, loading: false });
        } catch (error) {
            set({ error: error.message, loading: false });
            console.error('Error fetching products:', error);
        }
    },

    // Create a new product
    createProduct: async (productData) => {
        set({ loading: true, error: null });
        try {
            const headers = { 'Content-Type': 'application/json' };

            const response = await fetch(`${API_URL}/products`, {
                method: 'POST',
                headers,
                body: JSON.stringify(productData),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to create product');
            }
            const newProduct = await response.json();
            set((state) => ({ products: [newProduct, ...state.products], loading: false }));
            return newProduct;
        } catch (error) {
            set({ error: error.message, loading: false });
            console.error('Error creating product:', error);
        }
    },

    // Get product by ID
    getProductById: async (id) => {
        set({ loading: true, error: null });
        try {
            const response = await fetch(`${API_URL}/products/${id}`);
            if (!response.ok) throw new Error('Product not found');
            const data = await response.json();
            set({ selectedProduct: data, loading: false });
            return data;
        } catch (error) {
            set({ error: error.message, loading: false });
            console.error('Error fetching product:', error);
        }
    },

    // Update product by ID
    updateProduct: async (id, productData) => {
        set({ loading: true, error: null });
        try {
            const headers = { 'Content-Type': 'application/json' };

            const response = await fetch(`${API_URL}/products/${id}`, {
                method: 'PUT',
                headers,
                body: JSON.stringify(productData),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to update product');
            }
            const updatedProduct = await response.json();
            set((state) => ({
                products: state.products.map((p) => (p._id === id ? updatedProduct : p)),
                selectedProduct: updatedProduct,
                loading: false,
            }));
            return updatedProduct;
        } catch (error) {
            set({ error: error.message, loading: false });
            console.error('Error updating product:', error);
        }
    },

    // Delete product by ID
    deleteProduct: async (id) => {
        set({ loading: true, error: null });
        try {
            const headers = {};

            const response = await fetch(`${API_URL}/products/${id}`, {
                method: 'DELETE',
                headers,
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to delete product');
            }
            set((state) => ({
                products: state.products.filter((p) => p._id !== id),
                loading: false,
            }));
            return true;
        } catch (error) {
            set({ error: error.message, loading: false });
            console.error('Error deleting product:', error);
        }
    },
}));

export default useProductStore;