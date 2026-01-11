import { BrowserRouter, Route, Routes } from "react-router";
import {
  AdminLogPage,
  AdminLogsPage,
  AdminShopsPage,
  AuthPage,
  CatalogPage,
  FavoritePage,
  MainPage,
  NotFoundPage,
  PersonalAccountPage,
  ProductPage,
} from "../pages";
import { AdminLayout, MainLayout } from "../components";
import { CatalogContext } from "../contexts";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <CatalogContext.Provider>
              <MainLayout />
            </CatalogContext.Provider>
          }
        >
          <Route index element={<MainPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/favorite" element={<FavoritePage />} />
          <Route path="/account" element={<PersonalAccountPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminShopsPage />} />
          <Route path="logs" element={<AdminLogsPage />} />
          <Route path="log/:id" element={<AdminLogPage />} />
        </Route>
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
