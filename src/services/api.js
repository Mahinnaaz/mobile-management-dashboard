import axios from "axios";

const API = axios.create({
  baseURL: "https://api.restful-api.dev"
});

/* GET LIST */
export const getMobiles = () =>
  API.get("/objects");

/* ADD MOBILE */
export const addMobile = (data) =>
  API.post("/objects", data);

/* UPDATE MOBILE */
export const updateMobile = (id, data) =>
  API.put(`/objects/${id}`, data);

/* DELETE MOBILE */
export const deleteMobile = (id) =>
  API.delete(`/objects/${id}`);