import { configuration, privacypolicyview, termsandconditionview } from "../../../config/routeConsts";

export const sideBarDataList = [
  {
    text: "Common.PrivacyPolicy",
    url: privacypolicyview,
  },
  {
    text: "Common.TermsAndConditions",
    url: termsandconditionview,
  },
  {
    text: "Common.Configuration",
    url: configuration,
  },
];
