import { changepassword, editAccount } from "../../../config/routeConsts";

export const myAccountHeaderBreadcrumbData = [
  {
    title: "AuthRoute.Landing.Dashboard.2",
    url: "/",
  },
  {
    title: "AuthRoute.Header.MyAccount",
    url: "/myaccount",
  },
];

export const myAccountSideBarDataList = [
  {
    text: "AuthRoute.Landing.Profile.PersonalDetails.Title",
    url: editAccount,
  },
  {
    text: "AuthRoute.Landing.Profile.ChangePassword.Title",
    url: changepassword,
  },
];
