import { Routes, Route, Navigate } from "react-router-dom";
import { ROUTES } from "./routes";

import Home from "../pages/Home";
import Why from "../pages/Why";
import Finishing from "../pages/Finishing";
import Products from "../pages/Products";
import Contacts from "../pages/Contacts";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.WHY} element={<Why />} />
      <Route path={ROUTES.FINISHES} element={<Finishing />} />
      <Route path={ROUTES.PRODUCTS} element={<Products />} />
      <Route path={ROUTES.CONTACTS} element={<Contacts />} />
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
}