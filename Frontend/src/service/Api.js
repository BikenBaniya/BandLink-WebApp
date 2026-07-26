import axios from "axios";

const Api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// ================= USER =================

// Register
export const registerUser = (data) => {

    return Api.post(
        "/api/users/register",
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

};

// Login
export const loginUser = (data) => {

    return Api.post("/api/users/login", data);

};

// ================= OTP =================

// Send OTP
export const sendOTP = (email) => {

    return Api.post("/api/otp/send", {
        email,
    });

};

// Verify OTP
export const verifyOTP = (email, otp) => {

    return Api.post("/api/otp/verify", {
        email,
        otp,
    });

};

// ================= PASSWORD =================

// Forgot Password
export const forgotPassword = (email) => {

    return Api.post("/api/password/forgot-password", {
        email,
    });

};

// Reset Password
export const resetPassword = (email, otp, password) => {

    return Api.post("/api/password/reset-password", {
        email,
        otp,
        password,
    });

};

// ================= BANDS =================

// Create Band
export const createBand = (data) => {

    const token = localStorage.getItem("token");

    return Api.post(
        "/api/bands/create",
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        }
    );

};

// Get All Bands
export const getBands = () => {

    return Api.get("/api/bands");

};

// Get Single Band
export const getBand = (id) => {

    const token = localStorage.getItem("token");

    return Api.get(
        `/api/bands/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

};

// Update Band
export const updateBand = (id, data) => {

    const token = localStorage.getItem("token");

    return Api.put(
        `/api/bands/${id}`,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        }
    );

};

// Delete Band
export const deleteBand = (id) => {

    const token = localStorage.getItem("token");

    return Api.delete(
        `/api/bands/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

};

// ================= RECRUITMENT =================

// Create Recruitment
export const createRecruitment = (data) => {

    const token = localStorage.getItem("token");

    return Api.post(
        "/api/recruitment/create",
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

};

// Get All Recruitments
export const getRecruitments = () => {

    return Api.get("/api/recruitment");

};

// Get Single Recruitment
export const getRecruitment = (id) => {

    const token = localStorage.getItem("token");

    return Api.get(
        `/api/recruitment/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

};

// Update Recruitment
export const updateRecruitment = (id, data) => {

    const token = localStorage.getItem("token");

    return Api.put(
        `/api/recruitment/${id}`,
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

};

// Delete Recruitment
export const deleteRecruitment = (id) => {

    const token = localStorage.getItem("token");

    return Api.delete(
        `/api/recruitment/${id}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

};

// ================= EVENTS =================

// Create Event
export const createEvent = (data) => {

    return Api.post(
        "/api/events/create",
        data,
        {
            headers: {
     "Content-Type": "multipart/form-data",
 },
     }
);

};

// Get All Events
export const getEvents = () => {

    return Api.get("/api/events");

};

// Get Single Event
export const getEvent = (id) => {

    return Api.get(`/api/events/${id}`);

};

// Update Event
export const updateEvent = (id, data) => {

    return Api.put(
        `/api/events/${id}`,
        data,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

};

// Delete Event
export const deleteEvent = (id) => {

    return Api.delete(`/api/events/${id}`);

};
// ================= PROFILE =================

// Get Profile
export const getProfile = () => {

    const token = localStorage.getItem("token");

    return Api.get(
        "/api/users/profile",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

};

// Update Profile
export const updateProfile = (data) => {

    const token = localStorage.getItem("token");

    return Api.put(
        "/api/users/profile",
        data,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "multipart/form-data",
            },
        }
    );

};
export default Api;