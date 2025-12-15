import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const getAuthHeaders = () => {
  if (typeof window === 'undefined') {
    return { 'Content-Type': 'application/json' };
  }
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  };
};

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/products`, {
        headers: getAuthHeaders()
      });
      if (!response.ok) throw new Error('Failed to fetch products');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createProduct = createAsyncThunk(
  'products/createProduct',
  async (productData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/products`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(productData),
      });
      if (!response.ok) throw new Error('Failed to create product');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, ...productData }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'PATCH',
        headers: getAuthHeaders(),
        body: JSON.stringify(productData),
      });
      if (!response.ok) throw new Error('Failed to update product');
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      if (!response.ok) throw new Error('Failed to delete product');
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  fallbackItems: [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Smartphone",
    price: 129999,
    stock: 12,
    status: "In Stock",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-blue-titanium",
  },
  {
    id: 2,
    name: "MacBook Air M3",
    category: "Laptop",
    price: 149999,
    stock: 5,
    status: "Low Stock",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/macbook-air-m3",
  },
  {
    id: 3,
    name: "Sony WH-1000XM5",
    category: "Headphones",
    price: 29999,
    stock: 0,
    status: "Out of Stock",
    image: "https://m.media-amazon.com/images/I/41V5E6x3HVL._SL500_.jpg",
  },
  {
    id: 4,
    name: "Samsung Galaxy S24 Ultra",
    category: "Smartphone",
    price: 139999,
    stock: 8,
    status: "In Stock",
    image: "https://images.samsung.com/is/image/samsung/assets/in/smartphones/galaxy-s24-ultra/gallery/s24ultra.png",
  },
  {
    id: 5,
    name: "iPad Pro 12.9 (M2)",
    category: "Tablet",
    price: 124999,
    stock: 4,
    status: "Low Stock",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ipad-pro-12-m2",
  },
  {
    id: 6,
    name: "Apple Watch Series 9",
    category: "Wearable",
    price: 41999,
    stock: 10,
    status: "In Stock",
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/watch-s9",
  },
  {
    id: 7,
    name: "Sony PlayStation 5",
    category: "Gaming Console",
    price: 55999,
    stock: 3,
    status: "Low Stock",
    image: "https://m.media-amazon.com/images/I/51eOztNdC1L._SL1500_.jpg",
  },
  {
    id: 8,
    name: "Dell XPS 15",
    category: "Laptop",
    price: 189999,
    stock: 6,
    status: "In Stock",
    image: "https://i.dell.com/sites/csimages/Master_Imagery/all/xps-15-laptop.png",
  },
  {
    id: 9,
    name: "Bose QuietComfort Ultra",
    category: "Headphones",
    price: 34999,
    stock: 2,
    status: "Low Stock",
    image: "https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/headphones/qcu01",
  },
  {
    id: 10,
    name: "Canon EOS R10",
    category: "Camera",
    price: 89999,
    stock: 7,
    status: "In Stock",
    image: "https://m.media-amazon.com/images/I/71mL4uQeQvL._SL1500_.jpg",
  }
  ]
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts(state, action) {
      state.items = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
    handleAddProduct(state, action) {
      state.items.push(action.payload);
    },
    handleEditProduct(state, action) {
      const updated = action.payload;
      state.items = state.items?.map((p) =>
        p.id === updated.id ? updated : p
      );
    },
    handleDeleteProduct(state, action) {
      const id = action.payload;
      state.items = state.items.filter((p) => p.id !== id);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        if (state.items.length === 0) {
          state.items = state.fallbackItems;
        }
      })
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload;
        state.items = state.items.map((p) => {
          const productId = p._id || p.id;
          const updatedId = updated._id || updated.id;
          return productId === updatedId ? updated : p;
        });
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((p) => {
          const productId = p._id || p.id;
          return productId !== action.payload;
        });
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setProducts,
  clearError,
  handleAddProduct,
  handleEditProduct,
  handleDeleteProduct,
} = productsSlice.actions;

export const selectProducts = (state) => state.products.items;
export const selectProductsLoading = (state) => state.products.loading;
export const selectProductsError = (state) => state.products.error;

export default productsSlice.reducer;