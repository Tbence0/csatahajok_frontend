import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { deleteBattleResult, getBattleParticipants } from "../services/api";

const BATTLE_NAME = "Denmark Strait";

function getParticipantName(item) {
  if (typeof item === "string") return item;
  return item?.nev || item?.hajo || item?.name || "Ismeretlen hajó";
}

export default function DenmarkStraitPage() {
  const navigate = useNavigate();

  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingName, setDeletingName] = useState("");

  useEffect(() => {
    const fetchParticipants = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getBattleParticipants(BATTLE_NAME);
        setParticipants(data);
      } catch (err) {
        console.error(err.response?.data || err.message);
        setError("A csata résztvevőinek betöltése nem sikerült.");
      } finally {
        setLoading(false);
      }
    };

    fetchParticipants();
  }, []);

  const handleDelete = async (shipName) => {
    const confirmed = window.confirm("Biztosan szeretnéd törölni?");
    if (!confirmed) return;

    try {
      setDeletingName(shipName);
      await deleteBattleResult(BATTLE_NAME, shipName);
      window.alert("Sikeres törlés!");
      navigate("/");
    } catch (err) {
      console.error(err.response?.data || err.message);
    } finally {
      setDeletingName("");
    }
  };

  return (
    <section>
      <h1 className="text-center mb-4 section-title">{BATTLE_NAME}</h1>

      {loading && (
        <div className="d-flex justify-content-center py-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Betöltés...</span>
          </div>
        </div>
      )}

      {!loading && error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && (
        <div className="row g-3 justify-content-center">
          {participants.map((participant, index) => {
            const shipName = getParticipantName(participant);
            const isDeleting = deletingName === shipName;

            return (
              <div className="col-12 col-md-8 col-lg-6" key={`${shipName}-${index}`}>
                <div className="card border-0 shadow-sm">
                  <div className="card-body d-flex align-items-center justify-content-between gap-3 py-3 px-4">
                    <span className="fw-medium">{shipName}</span>

                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      title="Hajó törlése"
                      onClick={() => handleDelete(shipName)}
                      disabled={isDeleting}
                    >
                      {isDeleting ? (
                        <span className="spinner-border spinner-border-sm" aria-hidden="true" />
                      ) : (
                        <i className="bi bi-trash-fill" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}