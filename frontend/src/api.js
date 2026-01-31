import axios from "axios";

{/* Si la API está en otro puerto o dominio, se cambia aquí */}
const api = axios.create({
    baseURL: "http://localhost:8000"
});

export default api;