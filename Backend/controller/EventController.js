const {
    createEvent,
    getAllEvents,
    getEventById,
    updateEventById,
    deleteEventById,
} = require("../model/eventModel");

// ================= CREATE EVENT =================

const addEvent = (req, res) => {

    const {
        title,
        event_date,
        event_time,
        description,
    } = req.body;

    const poster = req.file ? req.file.filename : null;

    createEvent(
        title,
        event_date,
        event_time,
        poster,
        description,
        (err) => {

            if (err) {

                return res.status(500).json({
                    message: err.message,
                });

            }

            return res.status(201).json({
                message: "Event created successfully",
            });

        }
    );

};

// ================= GET ALL EVENTS =================

const getEvents = (req, res) => {

    getAllEvents((err, result) => {

        if (err) {

            return res.status(500).json({
                message: err.message,
            });

        }

        return res.status(200).json(result);

    });

};

// ================= GET SINGLE EVENT =================

const getEvent = (req, res) => {

    const { id } = req.params;

    getEventById(id, (err, result) => {

        if (err) {

            return res.status(500).json({
                message: err.message,
            });

        }

        if (result.length === 0) {

            return res.status(404).json({
                message: "Event not found",
            });

        }

        return res.status(200).json(result[0]);

    });

};

// ================= UPDATE EVENT =================

const updateEvent = (req, res) => {

    const { id } = req.params;

    const {
        title,
        event_date,
        event_time,
        description,
    } = req.body;

    const poster = req.file ? req.file.filename : null;

    updateEventById(
        id,
        title,
        event_date,
        event_time,
        poster,
        description,
        (err) => {

            if (err) {

                return res.status(500).json({
                    message: err.message,
                });

            }

            return res.status(200).json({
                message: "Event updated successfully",
            });

        }
    );

};

// ================= DELETE EVENT =================

const deleteEvent = (req, res) => {

    const { id } = req.params;

    deleteEventById(id, (err) => {

        if (err) {

            return res.status(500).json({
                message: err.message,
            });

        }

        return res.status(200).json({
            message: "Event deleted successfully",
        });

    });

};

module.exports = {

    addEvent,

    getEvents,

    getEvent,

    updateEvent,

    deleteEvent,

};