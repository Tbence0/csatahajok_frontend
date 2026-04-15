import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getShipByName } from "../services/api";

export default function ShipDetailsPage() {
  const { name = "" } = useParams();
  const navigate = useNavigate();

  const [ship, setShip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchShip = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getShipByName(name);
        setShip(data);
      } catch (err) {
        console.error(err.response?.data || err.message);
        setError("A hajó adatainak betöltése nem sikerült.");
      } finally {
        setLoading(false);
      }
    };

    fetchShip();
  }, [name]);

  return (
    <section className="d-flex flex-column align-items-center text-center">
      {loading && (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Betöltés...</span>
          </div>
        </div>
      )}

      {!loading && error && <div className="alert alert-danger w-100">{error}</div>}

      {!loading && !error && ship && (
        <>
          <h1 className="section-title mb-4">{ship.nev}</h1>

          <div className="card details-card border-0 shadow-sm">
            <div className="card-body py-4">
              <p className="mb-2">
                <strong>Osztály:</strong> {ship.osztaly}
              </p>
              <p className="mb-2">
                <strong>Felavatva:</strong> {ship.felavatva}
              </p>
              <p className="mb-2">
                <strong>Ágyúk száma:</strong> {ship.agyukSzama}
              </p>
              <p className="mb-2">
                <strong>Kaliber:</strong> {ship.kaliber}
              </p>
              <p className="mb-0">
                <strong>Vízkiszorítás:</strong> {ship.vizkiszoritas}
              </p>
            </div>
          </div>

          <button className="btn btn-primary mt-4 px-4" onClick={() => navigate("/")}>
            Vissza a csatahajókhoz
          </button>
        </>
      )}
    </section>
  );
}