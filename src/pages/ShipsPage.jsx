import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllShips } from "../services/api";

export default function ShipsPage() {
  const [ships, setShips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchShips = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getAllShips();
        setShips(data);
      } catch (err) {
        console.error(err.response?.data || err.message);
        setError("A hajók betöltése nem sikerült.");
      } finally {
        setLoading(false);
      }
    };

    fetchShips();
  }, []);

  return (
    <section>
      <h1 className="text-center mb-4 section-title">Csatahajók</h1>

      {loading && (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Betöltés...</span>
          </div>
        </div>
      )}

      {!loading && error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="row g-4 justify-content-center">
          {ships.map((ship) => (
            <div className="col-12 col-sm-6 col-lg-4" key={ship.nev}>
              <div
                className="card ship-name-card h-100 border-0 shadow-sm"
                role="button"
                onClick={() => navigate(`/hajo/${encodeURIComponent(ship.nev)}`)}
              >
                <div className="card-body d-flex align-items-center justify-content-center text-center py-4">
                  <span className="fw-semibold">{ship.nev}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}