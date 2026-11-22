import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import SynthuriPage from "./pages/SynthuriPage.jsx";
import SynthDetaliuPage from "./pages/SynthDetaliuPage.jsx";
import AccesoriuDetaliuPage from "./pages/AccesoriuDetaliuPage.jsx";
import WishlistPage from "./pages/WishlistPage.jsx";
import IstoriePage from "./pages/IstoriePage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<SynthuriPage />} />
        <Route path="/synthuri/:id" element={<SynthDetaliuPage />} />
        <Route path="/accesorii/:id" element={<AccesoriuDetaliuPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/istorie" element={<IstoriePage />} />
        <Route path="/despre" element={<DesprePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}