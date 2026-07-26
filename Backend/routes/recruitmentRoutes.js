const express = require("express");

const router = express.Router();

const {
    addRecruitment,
    getRecruitments,
    getRecruitment,
    updateRecruitment,
    deleteRecruitment,
} = require("../controller/recruitmentController");

const verifyToken = require("../middleware/auth");

// ================= GET ALL RECRUITMENTS =================

router.get("/", getRecruitments);

// ================= GET SINGLE RECRUITMENT =================

router.get(
    "/:id",
    verifyToken,
    getRecruitment
);

// ================= CREATE RECRUITMENT =================

router.post(
    "/create",
    verifyToken,
    addRecruitment
);

// ================= UPDATE RECRUITMENT =================

router.put(
    "/:id",
    verifyToken,
    updateRecruitment
);

// ================= DELETE RECRUITMENT =================

router.delete(
    "/:id",
    verifyToken,
    deleteRecruitment
);

module.exports = router;