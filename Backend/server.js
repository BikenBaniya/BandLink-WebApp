require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

require("./database/db");

const userRoutes = require("./routes/userRoutes");
const otpRoutes = require("./routes/otpRoutes");
const passwordRoutes = require("./routes/passwordRoutes");
app.use(cors());
const bandRoutes = require("./routes/bandRoutes");
app.use("/api/bands", bandRoutes);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

app.use("/api/users", userRoutes);
app.use("/api/otp", otpRoutes);
app.use("/api/password", passwordRoutes);

app.get("/", (req, res) => {
    res.send("BandLink Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});