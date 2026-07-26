require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

require("./database/db");

// ================= ROUTES =================

const userRoutes = require("./routes/userRoutes");
const otpRoutes = require("./routes/otpRoutes");
const passwordRoutes = require("./routes/passwordRoutes");
const bandRoutes = require("./routes/bandRoutes");
const recruitmentRoutes = require("./routes/recruitmentRoutes");
const eventRoutes = require("./routes/eventRoutes");

// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

// ================= API ROUTES =================

app.use("/api/users", userRoutes);

app.use("/api/otp", otpRoutes);

app.use("/api/password", passwordRoutes);

app.use("/api/bands", bandRoutes);

app.use("/api/recruitment", recruitmentRoutes);

app.use("/api/events", eventRoutes);

// ================= HOME =================

app.get("/", (req, res) => {

    res.send("BandLink Backend Running 🚀");

});

// ================= SERVER =================

// ================= SERVER =================

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "test") {

    app.listen(PORT, () => {

        console.log(`🚀 Server running on port ${PORT}`);

    });

}

module.exports = app;