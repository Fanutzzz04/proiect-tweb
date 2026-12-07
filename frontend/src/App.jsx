import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";
import SynthuriPage from "./pages/SynthuriPage.jsx";
import SynthDetaliuPage from "./pages/SynthDetaliuPage.jsx";
import AdminStocPage from "./pages/AdminStocPage.jsx";
import AccesoriuDetaliuPage from "./pages/AccesoriuDetaliuPage.jsx";
import WishlistPage from "./pages/WishlistPage.jsx";
import IstoriePage from "./pages/IstoriePage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Publice — accesibile tuturor vizitatorilor */}
        <Route path="/" element={<SynthuriPage />} />
        <Route path="/synthuri/:id" element={<SynthDetaliuPage />} />
        <Route path="/accesorii/:id" element={<AccesoriuDetaliuPage />} />
        <Route path="/istorie" element={<IstoriePage />} />
        <Route path="/despre" element={<DesprePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Private — strict pentru utilizatori autentificați (actualizare stoc) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminStocPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}