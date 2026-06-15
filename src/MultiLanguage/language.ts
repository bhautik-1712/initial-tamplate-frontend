import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslation from "./Locals/en.json";
import elTranslation from "./Locals/el.json";

const storedLanguage = localStorage.getItem("language") ? JSON.parse(localStorage.getItem("language")||"en") : "en";

i18n.use(initReactI18next).init({
  resources: {
    en: enTranslation,
    el: elTranslation,
  },
  lng: storedLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
