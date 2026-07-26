import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ErrorPage from "./pages/ErrorPage";
import VerifyOTP from "./pages/VerifyOTP";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import ProtectedRoute from "./components/ProtectedRoute";

import CreateBand from "./pages/CreateBand";
import EditBand from "./pages/EditBand";
import EditEvent from "./pages/EditEvent";
import Bands from "./pages/Bands";

import Events from "./pages/Events";
import CreateEvent from "./pages/CreateEvent";

import Recruitment from "./pages/Recruitment";
import EditRecruitment from "./pages/EditRecruitment";

import MyProfile from "./pages/MyProfile";
import EditProfile from "./pages/EditProfile";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/signup"
                    element={<Signup />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/verify-otp"
                    element={<VerifyOTP />}
                />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                <Route
                    path="/reset-password"
                    element={<ResetPassword />}
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                {/* ================= BANDS ================= */}

                <Route
                    path="/bands"
                    element={
                        <ProtectedRoute>
                            <Bands />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/create-band"
                    element={
                        <ProtectedRoute>
                            <CreateBand />
                        </ProtectedRoute>
                    }
                />
                <Route
    path="/edit-event/:id"
    element={
        <ProtectedRoute>
            <EditEvent />
        </ProtectedRoute>
    }
/>

                <Route
                    path="/edit-band/:id"
                    element={
                        <ProtectedRoute>
                            <EditBand />
                        </ProtectedRoute>
                    }
                />

                {/* ================= EVENTS ================= */}

                <Route
                    path="/events"
                    element={
                        <ProtectedRoute>
                            <Events />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/create-event"
                    element={
                        <ProtectedRoute>
                            <CreateEvent />
                        </ProtectedRoute>
                    }
                />

                {/* ================= RECRUITMENT ================= */}

                <Route
                    path="/recruitment"
                    element={
                        <ProtectedRoute>
                            <Recruitment />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-recruitment/:id"
                    element={
                        <ProtectedRoute>
                            <EditRecruitment />
                        </ProtectedRoute>
                    }
                />

                {/* ================= PROFILE ================= */}

                <Route
                    path="/my-profile"
                    element={
                        <ProtectedRoute>
                            <MyProfile />
                        </ProtectedRoute>
                    }
                />
                <Route
    path="/edit-profile"
    element={
        <ProtectedRoute>
            <EditProfile />
        </ProtectedRoute>
    }
/>

                <Route
                    path="*"
                    element={<ErrorPage />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;
