import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import SynthuriPage from "./pages/SynthuriPage.jsx";
import SynthDetaliuPage from "./pages/SynthDetaliuPage.jsx";
import DesprePage from "./pages/DesprePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<SynthuriPage />} />
        <Route path="/synthuri/:id" element={<SynthDetaliuPage />} />
        <Route path="/despre" element={<DesprePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}