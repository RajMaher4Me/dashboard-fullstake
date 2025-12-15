import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,   
  token: null,  
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setToken: (state, action) => {
      const { token, user } = action.payload;

      state.token = token;
      state.user = user || null;

      if (token) {
        localStorage.setItem("token", token);
        document.cookie = `token=${token}; path=/; max-age=86400`;
      }
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
      }
    },

    removeToken: (state) => {
      state.token = null;
      state.user = null;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    },

    loadUserFromStorage: (state) => {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem("token");
        const user = localStorage.getItem("user");

        state.token = token || null;
        state.user = user ? JSON.parse(user) : null;
        
        if (token) {
          document.cookie = `token=${token}; path=/; max-age=86400`;
        }
      }
    },
  },
});

export const { setToken, removeToken, loadUserFromStorage } = userSlice.actions;

export const selectUser = (state) => state.user.user;
export const selectToken = (state) => state.user.token;

export default userSlice.reducer;
