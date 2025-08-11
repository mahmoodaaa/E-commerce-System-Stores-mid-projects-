import axios from "axios";

const axiosInstance = axios.create({
	baseURL: import.meta.mode === "development" ? "http://localhost:5000/api" : "/api", // or 5001 if backend is there
	withCredentials: true,
});
export default axiosInstance;