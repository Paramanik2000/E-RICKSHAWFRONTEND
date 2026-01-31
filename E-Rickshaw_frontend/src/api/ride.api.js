import API from "./axios";

export const bookRide = (rideData) => {
  return API.post("/api/rides/", rideData);
};

export const getUserRides = (userId) => {
  return API.get(`/api/rides/user/${userId}`);
};

export const cancelRide = (rideId) => {
  return API.post(`/api/rides/${rideId}/cancel`);
};
