const {
    createRecruitment,
    getAllRecruitments,
    getRecruitmentById,
    updateRecruitmentById,
    deleteRecruitmentById,
} = require("../model/recruitmentModel");

// ================= CREATE RECRUITMENT =================

const addRecruitment = (req, res) => {

    const {
        band_id,
        name,
        contact_number,
        role,
        experience,
        location,
        description,
    } = req.body;

    const created_by = req.user.id;

    createRecruitment(
        band_id,
        name,
        contact_number,
        role,
        experience,
        location,
        description,
        created_by,
        (err) => {

            if (err) {

                return res.status(500).json({
                    message: err.message,
                });

            }

            return res.status(201).json({
                message: "Recruitment posted successfully",
            });

        }
    );

};

// ================= GET ALL RECRUITMENTS =================

const getRecruitments = (req, res) => {

    getAllRecruitments((err, result) => {

        if (err) {

            return res.status(500).json({
                message: err.message,
            });

        }

        return res.status(200).json(result);

    });

};

// ================= GET SINGLE RECRUITMENT =================

const getRecruitment = (req, res) => {

    const { id } = req.params;

    getRecruitmentById(id, (err, result) => {

        if (err) {

            return res.status(500).json({
                message: err.message,
            });

        }

        if (result.length === 0) {

            return res.status(404).json({
                message: "Recruitment not found",
            });

        }

        return res.status(200).json(result[0]);

    });

};

// ================= UPDATE RECRUITMENT =================

const updateRecruitment = (req, res) => {

    const { id } = req.params;

    const {
        band_id,
        name,
        contact_number,
        role,
        experience,
        location,
        description,
    } = req.body;

    const created_by = req.user.id;

    updateRecruitmentById(
        id,
        band_id,
        name,
        contact_number,
        role,
        experience,
        location,
        description,
        created_by,
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: err.message,
                });

            }

            if (result.affectedRows === 0) {

                return res.status(403).json({
                    message: "You can only edit your own recruitment.",
                });

            }

            return res.status(200).json({
                message: "Recruitment updated successfully",
            });

        }
    );

};

// ================= DELETE RECRUITMENT =================

const deleteRecruitment = (req, res) => {

    const { id } = req.params;

    const created_by = req.user.id;

    deleteRecruitmentById(
        id,
        created_by,
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: err.message,
                });

            }

            if (result.affectedRows === 0) {

                return res.status(403).json({
                    message: "You can only delete your own recruitment.",
                });

            }

            return res.status(200).json({
                message: "Recruitment deleted successfully",
            });

        }
    );

};

module.exports = {

    addRecruitment,

    getRecruitments,

    getRecruitment,

    updateRecruitment,

    deleteRecruitment,

};