import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    userList: [],
    isLoading: true,
    isDeleteLoading: false,
    isUpdateLoading: false,
  },
  reducers: {
    //Listing users
    requestuserList: (state) => {
      return { ...state, isLoading: true };
    },
    responceuserList: (state, action) => {
      return { ...state, isLoading: false, userList: action.payload };
    },
    erroruserList: (state) => {
      return { ...state, isLoading: false, userList: [] };
    },

    //View user
    requestuserView: (state) => {
      return { ...state, isLoading: true };
    },
    responceuserView: (state, action) => {
      return { ...state, isLoading: false, user: action.payload };
    },
    erroruserView: (state) => {
      return { ...state, isLoading: false, user: null };
    },

    //Status Update
    requestuserStatus: (state) => {
      return { ...state, isLoading: true };
    },
    responceuserStatus: (state) => {
      return { ...state, isLoading: false };
    },
    erroruserStatus: (state) => {
      return { ...state, isLoading: false };
    },
  },
});

export default userSlice.reducer;

export const {
  requestuserList,
  responceuserList,
  erroruserList,
  requestuserView,
  responceuserView,
  erroruserView,
  requestuserStatus,
  responceuserStatus,
  erroruserStatus,
} = userSlice.actions;
