import axios from "axios";

const Api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

// ================= USER =================

// Register
export const registerUser = (data) => {
    return Api.post("/api/users/register", data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

// Login
export const loginUser = (data) => {
    return Api.post("/api/users/login", data);
};

// ================= OTP =================

export const sendOTP = (email) => {
    return Api.post("/api/otp/send", { email });
};

export const verifyOTP = (email, otp) => {
    return Api.post("/api/otp/verify", {
        email,
        otp,
    });
};

// ================= PASSWORD =================

export const forgotPassword = (email) => {
    return Api.post("/api/password/forgot-password", {
        email,
    });
};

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

    return Api.get(`/api/bands/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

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

export default Api;