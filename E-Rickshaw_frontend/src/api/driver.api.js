import API from "./axios";

export const loginDriver = (data) =>
  API.post("/drivers/login", data);

export const updateAvailability = (id, is_available) =>
  API.put(`/drivers/${id}`, { is_available });
