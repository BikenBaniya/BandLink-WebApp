const db = require("../database/db");

// ================= CREATE RECRUITMENT =================

const createRecruitment = (
    band_id,
    name,
    contact_number,
    role,
    experience,
    location,
    description,
    created_by,
    callback
) => {

    const sql = `
        INSERT INTO recruitment
        (
            band_id,
            name,
            contact_number,
            role,
            experience,
            location,
            description,
            created_by
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            band_id || null,
            name,
            contact_number,
            role,
            experience,
            location,
            description,
            created_by,
        ],
        callback
    );

};

// ================= GET ALL RECRUITMENTS =================

const getAllRecruitments = (callback) => {

    const sql = `
        SELECT
            recruitment.*,
            bands.band_name
        FROM recruitment
        LEFT JOIN bands
        ON recruitment.band_id = bands.id
        ORDER BY recruitment.created_at DESC
    `;

    db.query(sql, callback);

};

// ================= GET SINGLE RECRUITMENT =================

const getRecruitmentById = (id, callback) => {

    const sql = `
        SELECT *
        FROM recruitment
        WHERE id = ?
    `;

    db.query(sql, [id], callback);

};

// ================= UPDATE RECRUITMENT =================

const updateRecruitmentById = (
    id,
    band_id,
    name,
    contact_number,
    role,
    experience,
    location,
    description,
    created_by,
    callback
) => {

    const sql = `
        UPDATE recruitment
        SET
            band_id = ?,
            name = ?,
            contact_number = ?,
            role = ?,
            experience = ?,
            location = ?,
            description = ?
        WHERE id = ?
        AND created_by = ?
    `;

    db.query(
        sql,
        [
            band_id || null,
            name,
            contact_number,
            role,
            experience,
            location,
            description,
            id,
            created_by,
        ],
        callback
    );

};

// ================= DELETE RECRUITMENT =================

const deleteRecruitmentById = (
    id,
    created_by,
    callback
) => {

    const sql = `
        DELETE FROM recruitment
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

    createRecruitment,

    getAllRecruitments,

    getRecruitmentById,

    updateRecruitmentById,

    deleteRecruitmentById,

};