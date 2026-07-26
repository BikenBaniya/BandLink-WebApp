const db = require("../database/db");

// ================= CREATE USER =================

const createUser = (
    name,
    email,
    password,
    image,
    callback
) => {

    const sql = `
        INSERT INTO users
        (
            name,
            email,
            password,
            image
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            name,
            email,
            password,
            image,
        ],
        callback
    );

};

// ================= FIND USER =================

const findUserByEmail = (
    email,
    callback
) => {

    const sql = `
        SELECT *
        FROM users
        WHERE email = ?
    `;

    db.query(
        sql,
        [email],
        callback
    );

};

// ================= SAVE OTP =================

const saveOTP = (
    email,
    otp,
    expiry,
    callback
) => {

    const sql = `
        UPDATE users
        SET
            otp = ?,
            otp_expiry = ?
        WHERE email = ?
    `;

    db.query(
        sql,
        [
            otp,
            expiry,
            email,
        ],
        callback
    );

};

// ================= VERIFY USER =================

const verifyUser = (
    email,
    callback
) => {

    const sql = `
        UPDATE users
        SET
            is_verified = 1,
            otp = NULL,
            otp_expiry = NULL
        WHERE email = ?
    `;

    db.query(
        sql,
        [email],
        callback
    );

};

// ================= UPDATE PASSWORD =================

const updatePassword = (
    email,
    password,
    callback
) => {

    const sql = `
        UPDATE users
        SET
            password = ?,
            otp = NULL,
            otp_expiry = NULL
        WHERE email = ?
    `;

    db.query(
        sql,
        [
            password,
            email,
        ],
        callback
    );

};
// ================= GET PROFILE =================

const getUserById = (
    id,
    callback
) => {

    const sql = `
        SELECT
            id,
            name,
            email,
            image,
            phone,
            address,
            bio
        FROM users
        WHERE id = ?
    `;

    db.query(
        sql,
        [id],
        callback
    );

};

// ================= UPDATE PROFILE =================

const updateUserProfile = (
    id,
    name,
    phone,
    address,
    bio,
    image,
    callback
) => {

    let sql;
    let values;

    if (image) {

        sql = `
            UPDATE users
            SET
                name = ?,
                phone = ?,
                address = ?,
                bio = ?,
                image = ?
            WHERE id = ?
        `;

        values = [
            name,
            phone,
            address,
            bio,
            image,
            id,
        ];

    } else {

        sql = `
            UPDATE users
            SET
                name = ?,
                phone = ?,
                address = ?,
                bio = ?
            WHERE id = ?
        `;

        values = [
            name,
            phone,
            address,
            bio,
            id,
        ];

    }

    db.query(
        sql,
        values,
        callback
    );

};

// ================= EXPORTS =================

module.exports = {

    createUser,

    findUserByEmail,

    saveOTP,

    verifyUser,

    updatePassword,

    getUserById,

    updateUserProfile,

};