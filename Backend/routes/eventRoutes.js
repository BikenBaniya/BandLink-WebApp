const express = require("express");
const router = express.Router();

const {
    addEvent,
    getEvents,
    getEvent,
    updateEvent,
    deleteEvent,
} = require("../controller/eventController");

const upload = require("../middleware/upload");

// ================= CREATE EVENT =================

router.post(
    "/create",
    upload.single("poster"),
    addEvent
);

// ================= GET ALL EVENTS =================

router.get(
    "/",
    getEvents
);

// ================= GET SINGLE EVENT =================

router.get(
    "/:id",
    getEvent
);

// ================= UPDATE EVENT =================

router.put(
    "/:id",
    upload.single("poster"),
    updateEvent
);

// ================= DELETE EVENT =================

router.delete(
    "/:id",
    deleteEvent
);

module.exports = router;