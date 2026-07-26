const {
    createBand,
    getAllBands,
    getBandById,
    updateBandById,
    deleteBandById,
} = require("../model/bandModel");

// ================= CREATE BAND =================

const addBand = (req, res) => {

    const {
        band_name,
        genre,
        location,
        bio,
    } = req.body;

    const created_by = req.user.id;

    const cover_image = req.file
        ? req.file.filename
        : null;

    createBand(
        band_name,
        genre,
        location,
        bio,
        cover_image,
        created_by,
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: err.message,
                });
            }

            return res.status(201).json({
                message: "Band created successfully",
            });

        }
    );

};

// ================= GET ALL BANDS =================

const getBands = (req, res) => {

    getAllBands((err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message,
            });
        }

        return res.status(200).json(result);

    });

};

// ================= GET SINGLE BAND =================

const getSingleBand = (req, res) => {

    const { id } = req.params;

    getBandById(id, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message,
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Band not found",
            });
        }

        return res.status(200).json(result[0]);

    });

};

// ================= UPDATE BAND =================

const updateBand = (req, res) => {

    const { id } = req.params;

    const {
        band_name,
        genre,
        location,
        bio,
    } = req.body;

    const created_by = req.user.id;

    const cover_image = req.file
        ? req.file.filename
        : null;

    updateBandById(
        id,
        band_name,
        genre,
        location,
        bio,
        cover_image,
        created_by,
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: err.message,
                });
            }

            if (result.affectedRows === 0) {
                return res.status(403).json({
                    message: "You can only edit your own band.",
                });
            }

            return res.status(200).json({
                message: "Band updated successfully",
            });

        }
    );

};

// ================= DELETE BAND =================

const deleteBand = (req, res) => {

    const { id } = req.params;

    const created_by = req.user.id;

    deleteBandById(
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
                    message: "You can only delete your own band.",
                });
            }

            return res.status(200).json({
                message: "Band deleted successfully",
            });

        }
    );

};

module.exports = {
    addBand,
    getBands,
    getSingleBand,
    updateBand,
    deleteBand,
};