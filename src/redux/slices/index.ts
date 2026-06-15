
import signinSlices from "./signinSlices";
import forgotpasswordSlice from "./forgotpasswordSlice";
import resetpasswordSlice from "./resetpasswordSlice";
import viewprofileSlice from "./viewprofileSlice";
import updateprofileSlice from "./updateprofileSlice";
import userSlice from "./userSlice";
import cmsSlice from "./cmsSlice";
import goalSlice from "./goalSlice";
import activityStatusSlice from "./activityStatusSlice";
import foodCategorySlice from "./foodCategorySlice";
import dailyTargetSlice from "./dailyTargetSlice";
import configurationSlice from "./configurationSlice";

import dashboardSlice from "./dashboardSlice";

export const rootReducer = {
  signin: signinSlices,
  viewprofile: viewprofileSlice,
  updateprofile: updateprofileSlice,
  forgotpassword: forgotpasswordSlice,
  resetpassword: resetpasswordSlice,
  dashboard: dashboardSlice,
  user: userSlice,
  cms: cmsSlice,
  configuration: configurationSlice,
  goal: goalSlice,
  activityStatus: activityStatusSlice,
  foodCategory: foodCategorySlice,
  dailyTarget: dailyTargetSlice,
};
