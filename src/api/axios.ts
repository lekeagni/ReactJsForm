import axios from "axios";

const Api = axios.create({
  baseURL: "http://localhost:8090/products",
  headers: {
    "Content-Type": "application/json"
  },
  withCredentials: false
});

// Intercepteur pour gérer les erreurs globalement
Api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("Erreur API:", error);
    if (error.response) {
      // Le serveur a répondu avec un code d'erreur
      throw new Error(error.response.data.message || "Erreur serveur");
    } else if (error.request) {
      // La requête a été faite mais pas de réponse
      throw new Error("Impossible de contacter le serveur");
    } else {
      // Erreur lors de la configuration de la requête
      throw new Error("Erreur de requête");
    }
  }
);

export default Api;