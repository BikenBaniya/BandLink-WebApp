const db = require("../database/db");

// ================= CREATE EVENT =================

const createEvent = (
    title,
    event_date,
    event_time,
    poster,
    description,
    callback
) => {

    const sql = `
        INSERT INTO events
        (
            title,
            event_date,
            event_time,
            poster,
            description
        )
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            title,
            event_date,
            event_time,
            poster,
            description,
        ],
        callback
    );

};

// ================= GET ALL EVENTS =================

const getAllEvents = (callback) => {

    const sql = `
        SELECT *
        FROM events
        ORDER BY id DESC
    `;

    db.query(sql, callback);

};

// ================= GET SINGLE EVENT =================

const getEventById = (
    id,
    callback
) => {

    const sql = `
        SELECT *
        FROM events
        WHERE id = ?
    `;

    db.query(
        sql,
        [id],
        callback
    );

};
// ================= UPDATE EVENT =================

const updateEventById = (
    id,
    title,
    event_date,
    event_time,
    poster,
    description,
    callback
) => {

    let sql;
    let values;

    if (poster) {

        sql = `
            UPDATE events
            SET
                title = ?,
                event_date = ?,
                event_time = ?,
                poster = ?,
                description = ?
            WHERE id = ?
        `;

        values = [
            title,
            event_date,
            event_time,
            poster,
            description,
            id,
        ];

    } else {

        sql = `
            UPDATE events
            SET
                title = ?,
                event_date = ?,
                event_time = ?,
                description = ?
            WHERE id = ?
        `;

        values = [
            title,
            event_date,
            event_time,
            description,
            id,
        ];

    }

    db.query(sql, values, callback);

};

// ================= DELETE EVENT =================

const deleteEventById = (
    id,
    callback
) => {

    const sql = `
        DELETE FROM events
        WHERE id = ?
    `;

    db.query(
        sql,
        [id],
        callback
    );

};

module.exports = {

    createEvent,

    getAllEvents,

    getEventById,

    updateEventById,

    deleteEventById,

};