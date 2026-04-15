import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://localhost:7074",
});

export async function getAllShips() {
  const response = await api.get("/api/Hajo/All");
  return Array.isArray(response.data) ? response.data : [];
}

export async function getShipByName(name) {
  const response = await api.get(`/api/Hajo/ByName/${encodeURIComponent(name)}`);
  return response.data;
}

export async function getBattleParticipants(battleName) {
  const response = await api.get(
    `/api/Csata/Resztvevok/${encodeURIComponent(battleName)}`
  );
  return Array.isArray(response.data) ? response.data : [];
}

export async function deleteBattleResult(battleName, shipName) {
  return api.delete(
    `/api/Kimenet/KimenetTorles/${encodeURIComponent(battleName)}/${encodeURIComponent(shipName)}`
  );
}