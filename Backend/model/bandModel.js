const db = require("../database/db");

// ================= CREATE BAND =================

const createBand = (
    band_name,
    genre,
    location,
    bio,
    cover_image,
    created_by,
    callback
) => {

    const sql = `
        INSERT INTO bands
        (
            band_name,
            genre,
            location,
            bio,
            cover_image,
            created_by
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            band_name,
            genre,
            location,
            bio,
            cover_image,
            created_by,
        ],
        callback
    );

};

// ================= GET ALL BANDS =================

const getAllBands = (callback) => {

    const sql = `
        SELECT *
        FROM bands
        ORDER BY created_at DESC
    `;

    db.query(sql, callback);

};

// ================= GET SINGLE BAND =================

const getBandById = (
    id,
    callback
) => {

    const sql = `
        SELECT *
        FROM bands
        WHERE id = ?
    `;

    db.query(
        sql,
        [id],
        callback
    );

};

// ================= UPDATE BAND =================

const updateBandById = (
    id,
    band_name,
    genre,
    location,
    bio,
    cover_image,
    created_by,
    callback
) => {

    let sql;
    let values;

    if (cover_image) {

        sql = `
            UPDATE bands
            SET
                band_name = ?,
                genre = ?,
                location = ?,
                bio = ?,
                cover_image = ?
            WHERE id = ?
            AND created_by = ?
        `;

        values = [
            band_name,
            genre,
            location,
            bio,
            cover_image,
            id,
            created_by,
        ];

    } else {

        sql = `
            UPDATE bands
            SET
                band_name = ?,
                genre = ?,
                location = ?,
                bio = ?
            WHERE id = ?
            AND created_by = ?
        `;

        values = [
            band_name,
            genre,
            location,
            bio,
            id,
            created_by,
        ];

    }

    db.query(sql, values, callback);

};

// ================= DELETE BAND =================

const deleteBandById = (
    id,
    created_by,
    callback
) => {

    const sql = `
        DELETE FROM bands
        WHERE id = ?
        AND created_by = ?
    `;

    db.query(
        sql,
        [id, created_by],
        callback
    );

};

module.exports = {

    createBand,

    getAllBands,

    getBandById,

    updateBandById,

    deleteBandById,

};