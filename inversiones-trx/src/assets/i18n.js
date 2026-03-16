import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    es: {
      translation: {
        servicios: "Servicios",
        planes: "Planes",
        sectores: "Sectores",
        contacto: "Contacto",
        solicitar: "Solicitar cotización"
      }
    },
    en: {
      translation: {
        servicios: "Services",
        planes: "Plans",
        sectores: "Sectors",
        contacto: "Contact",
        solicitar: "Request quote"
      }
    }
  },
  lng: "es",
  fallbackLng: "es",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;