import axios from "axios";

const instancia = axios.create({
  baseURL: "http://localhost:3001/api", // CORRECCIÓN: Puerto 3001 según enunciado [cite: 21]
  headers: {
    "Content-Type": "application/json"
  }
});

export default instancia;