const express = require("express");

const router = express.Router();

const {
    addBand,
    getBands,
    deleteBand,
} = require("../controller/bandController");

const verifyToken = require("../middleware/auth");
const upload = require("../middleware/upload");

// GET ALL BANDS
router.get("/", getBands);

// CREATE BAND
router.post(
    "/create",
    verifyToken,
    upload.single("cover_image"),
    addBand
);

// DELETE BAND
router.delete(
    "/:id",
    verifyToken,
    deleteBand
);

module.exports = router;