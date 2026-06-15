import { createSlice } from "@reduxjs/toolkit";

const cmsSlice = createSlice({
  name: "cms",
  initialState: {
    cms: null,
    cmsList: null,
    isLoading: true,
    cmsPartner: null,
    isLoadingCMSPartner: false,
    isUpdateLoading: false,
  },
  reducers: {
    //View user cms
    requestcmsView: (state) => {
      return { ...state, isLoading: true };
    },
    responcecmsView: (state, action) => {
      return { ...state, isLoading: false, cms: action.payload };
    },
    errorcmsView: (state) => {
      return { ...state, isLoading: false, cms: null };
    },

    // update cms
    requestcmsUpdate: (state) => {
      return { ...state, isLoading: true };
    },
    responcecmsUpdate: (state) => {
      return { ...state, isLoading: false };
    },
    errorcmsUpdate: (state) => {
      return { ...state, isLoading: false };
    },
  },
});

export default cmsSlice.reducer;

export const {
  requestcmsView,
  responcecmsView,
  errorcmsView,
  errorcmsUpdate,
  requestcmsUpdate,
  responcecmsUpdate,
} = cmsSlice.actions;
