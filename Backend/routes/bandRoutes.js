const express = require("express");

const router = express.Router();

const {
    addBand,
    getBands,
    getSingleBand,
    updateBand,
    deleteBand,
} = require("../controller/bandController");

const verifyToken = require("../middleware/auth");
const upload = require("../middleware/upload");

// ================= GET ALL BANDS =================

router.get(
    "/",
    getBands
);

// ================= GET SINGLE BAND =================

router.get(
    "/:id",
    verifyToken,
    getSingleBand
);

// ================= CREATE BAND =================

router.post(
    "/create",
    verifyToken,
    upload.single("cover_image"),
    addBand
);

// ================= UPDATE BAND =================

router.put(
    "/:id",
    verifyToken,
    upload.single("cover_image"),
    updateBand
);

// ================= DELETE BAND =================

router.delete(
    "/:id",
    verifyToken,
    deleteBand
);

module.exports = router;