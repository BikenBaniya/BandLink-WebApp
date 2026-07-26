const {
    addBand,
    getBands,
    getSingleBand,
    updateBand,
    deleteBand,
} = require("../controller/bandController");

const {
    createBand,
    getAllBands,
    getBandById,
    updateBandById,
    deleteBandById,
} = require("../model/bandModel");

jest.mock("../model/bandModel", () => ({
    createBand: jest.fn(),
    getAllBands: jest.fn(),
    getBandById: jest.fn(),
    updateBandById: jest.fn(),
    deleteBandById: jest.fn(),
}));

const mockResponse = () => {
    const res = {};

    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);

    return res;
};

describe("Band Controller Tests", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("Create Band", () => {

        test("should create band successfully", () => {

            const req = {
                body: {
                    band_name: "BandLink",
                    genre: "Rock",
                    location: "Kathmandu",
                    bio: "Rock Band",
                },
                user: {
                    id: 1,
                },
                file: null,
            };

            const res = mockResponse();

            createBand.mockImplementation((
                band_name,
                genre,
                location,
                bio,
                cover_image,
                created_by,
                callback
            ) => {

                callback(null);

            });

            addBand(req, res);

            expect(res.status).toHaveBeenCalledWith(201);

            expect(res.json).toHaveBeenCalledWith({
                message: "Band created successfully",
            });

        });

        test("should return database error while creating band", () => {

            const req = {
                body: {
                    band_name: "BandLink",
                    genre: "Rock",
                    location: "Kathmandu",
                    bio: "Rock Band",
                },
                user: {
                    id: 1,
                },
                file: null,
            };

            const res = mockResponse();

            createBand.mockImplementation((
                band_name,
                genre,
                location,
                bio,
                cover_image,
                created_by,
                callback
            ) => {

                callback(new Error("Database Error"));

            });

            addBand(req, res);

            expect(res.status).toHaveBeenCalledWith(500);

            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });

    describe("Get Bands", () => {

        test("should return all bands", () => {

            const req = {};

            const res = mockResponse();

            const bands = [
                {
                    id: 1,
                    band_name: "BandLink",
                },
            ];

            getAllBands.mockImplementation((callback) => {

                callback(null, bands);

            });

            getBands(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith(bands);

        });

        test("should return database error while fetching bands", () => {

            const req = {};

            const res = mockResponse();

            getAllBands.mockImplementation((callback) => {

                callback(new Error("Database Error"));

            });

            getBands(req, res);

            expect(res.status).toHaveBeenCalledWith(500);

            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });    describe("Get Single Band", () => {

        test("should return single band", () => {

            const req = {
                params: {
                    id: 1,
                },
            };

            const res = mockResponse();

            const band = {
                id: 1,
                band_name: "BandLink",
            };

            getBandById.mockImplementation((id, callback) => {

                callback(null, [band]);

            });

            getSingleBand(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith(band);

        });

        test("should return band not found", () => {

            const req = {
                params: {
                    id: 1,
                },
            };

            const res = mockResponse();

            getBandById.mockImplementation((id, callback) => {

                callback(null, []);

            });

            getSingleBand(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "Band not found",
            });

        });

    });

    describe("Update Band", () => {

        test("should update band successfully", () => {

            const req = {

                params: {
                    id: 1,
                },

                body: {
                    band_name: "BandLink",
                    genre: "Rock",
                    location: "Kathmandu",
                    bio: "Updated Bio",
                },

                user: {
                    id: 1,
                },

                file: null,

            };

            const res = mockResponse();

            updateBandById.mockImplementation((
                id,
                band_name,
                genre,
                location,
                bio,
                cover_image,
                created_by,
                callback
            ) => {

                callback(null, {
                    affectedRows: 1,
                });

            });

            updateBand(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Band updated successfully",
            });

        });

        test("should deny updating other user's band", () => {

            const req = {

                params: {
                    id: 1,
                },

                body: {
                    band_name: "BandLink",
                    genre: "Rock",
                    location: "Kathmandu",
                    bio: "Updated Bio",
                },

                user: {
                    id: 1,
                },

                file: null,

            };

            const res = mockResponse();

            updateBandById.mockImplementation((
                id,
                band_name,
                genre,
                location,
                bio,
                cover_image,
                created_by,
                callback
            ) => {

                callback(null, {
                    affectedRows: 0,
                });

            });

            updateBand(req, res);

            expect(res.status).toHaveBeenCalledWith(403);

            expect(res.json).toHaveBeenCalledWith({
                message: "You can only edit your own band.",
            });

        });

    });

    describe("Delete Band", () => {

        test("should delete band successfully", () => {

            const req = {

                params: {
                    id: 1,
                },

                user: {
                    id: 1,
                },

            };

            const res = mockResponse();

            deleteBandById.mockImplementation((
                id,
                created_by,
                callback
            ) => {

                callback(null, {
                    affectedRows: 1,
                });

            });

            deleteBand(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Band deleted successfully",
            });

        });

        test("should deny deleting other user's band", () => {

            const req = {

                params: {
                    id: 1,
                },

                user: {
                    id: 1,
                },

            };

            const res = mockResponse();

            deleteBandById.mockImplementation((
                id,
                created_by,
                callback
            ) => {

                callback(null, {
                    affectedRows: 0,
                });

            });

            deleteBand(req, res);

            expect(res.status).toHaveBeenCalledWith(403);

            expect(res.json).toHaveBeenCalledWith({
                message: "You can only delete your own band.",
            });

        });

    });

});