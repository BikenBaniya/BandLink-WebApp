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
import Bands from "./pages/Bands";
import Events from "./pages/Events";
import Recruitment from "./pages/Recruitment";
import MyProfile from "./pages/MyProfile";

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
                    path="/edit-band/:id"
                    element={
                        <ProtectedRoute>
                            <EditBand />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/events"
                    element={
                        <ProtectedRoute>
                            <Events />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/recruitment"
                    element={
                        <ProtectedRoute>
                            <Recruitment />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/my-profile"
                    element={
                        <ProtectedRoute>
                            <MyProfile />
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