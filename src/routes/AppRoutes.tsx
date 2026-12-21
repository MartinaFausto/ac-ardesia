import { Routes, Route, Navigate } from "react-router-dom";
import { ROUTES } from "./routes";
import LanguageLayout from "./LanguageLayout";
import { DEFAULT_LANGUAGE, LANGUAGES } from "../i18n/languages";

import Home from "../pages/Home";
import Finishing from "../pages/Finishing";
import Products from "../pages/Products";
import Contacts from "../pages/Contacts";
import Privacy from "../pages/Privacy";
import Faq from "../pages/Faq";

// "/finishes" → "finishes": dentro il gruppo di ogni lingua i percorsi sono relativi
const relative = (path: string) => path.replace(/^\//, "");

export default function AppRoutes() {
  return (
    <Routes>
      {/* Italiano senza prefisso (/products), le altre lingue con prefisso (/de/products) */}
      {LANGUAGES.map(({ code }) => (
        <Route
          key={code}
          path={code === DEFAULT_LANGUAGE ? ROUTES.HOME : `/${code}`}
          element={<LanguageLayout language={code} />}
        >
          <Route index element={<Home />} />
          <Route path={relative(ROUTES.FINISHES)} element={<Finishing />} />
          <Route path={relative(ROUTES.PRODUCTS)} element={<Products />} />
          <Route path={relative(ROUTES.FAQ)} element={<Faq />} />
          <Route path={relative(ROUTES.CONTACTS)} element={<Contacts />} />
          <Route path={relative(ROUTES.PRIVACY)} element={<Privacy />} />
        </Route>
      ))}
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}
