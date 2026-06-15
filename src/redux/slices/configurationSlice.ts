import { createSlice } from "@reduxjs/toolkit";

const configurationSlice = createSlice({
  name: "configuration",
  initialState: {
    configuration: null,
    configurationList: null,
    isLoading: true,
    configurationPartner: null,
    isLoadingCMSPartner: false,
    isUpdateLoading: false,
  },
  reducers: {
    //View user configuration
    requestconfigurationView: (state) => {
      return { ...state, isLoading: true };
    },
    responceconfigurationView: (state, action) => {
      return { ...state, isLoading: false, configuration: action.payload };
    },
    errorconfigurationView: (state) => {
      return { ...state, isLoading: false, configuration: null };
    },

    // update configuration
    requestconfigurationUpdate: (state) => {
      return { ...state, isLoading: true };
    },
    responceconfigurationUpdate: (state) => {
      return { ...state, isLoading: false };
    },
    errorconfigurationUpdate: (state) => {
      return { ...state, isLoading: false };
    },
  },
});

export default configurationSlice.reducer;

export const {
  requestconfigurationView,
  responceconfigurationView,
  errorconfigurationView,
  errorconfigurationUpdate,
  requestconfigurationUpdate,
  responceconfigurationUpdate,
} = configurationSlice.actions;
