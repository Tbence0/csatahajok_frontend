import { Navigate, Route, Routes } from "react-router-dom";
import NavbarMenu from "./components/NavbarMenu";
import ShipsPage from "./pages/ShipsPage";
import ShipDetailsPage from "./pages/shipdetailspage.jsx";
import DenmarkStraitPage from "./pages/DenmarkStraitPage";

export default function App() {
  return (
    <div className="min-vh-100 bg-light">
      <NavbarMenu />

      <main className="container py-4 py-md-5">
        <Routes>
          <Route path="/" element={<ShipsPage />} />
          <Route path="/hajo/:name" element={<ShipDetailsPage />} />
          <Route path="/denmark-strait" element={<DenmarkStraitPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}