const {
    addRecruitment,
    getRecruitments,
    getRecruitment,
    updateRecruitment,
    deleteRecruitment,
} = require("../controller/recruitmentController");

const {
    createRecruitment,
    getAllRecruitments,
    getRecruitmentById,
    updateRecruitmentById,
    deleteRecruitmentById,
} = require("../model/recruitmentModel");

jest.mock("../model/recruitmentModel", () => ({
    createRecruitment: jest.fn(),
    getAllRecruitments: jest.fn(),
    getRecruitmentById: jest.fn(),
    updateRecruitmentById: jest.fn(),
    deleteRecruitmentById: jest.fn(),
}));

const mockResponse = () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe("Recruitment Controller Tests", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("Create Recruitment", () => {

        test("should create recruitment successfully", () => {

            const req = {
                body: {
                    band_id: 1,
                    name: "Biken",
                    contact_number: "9800000000",
                    role: "Guitarist",
                    experience: "2 Years",
                    location: "Kathmandu",
                    description: "Looking for band",
                },
                user: { id: 1 },
            };

            const res = mockResponse();

            createRecruitment.mockImplementation((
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
                callback(null);
            });

            addRecruitment(req, res);

            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith({
                message: "Recruitment posted successfully",
            });

        });

        test("should return database error while creating recruitment", () => {

            const req = {
                body: {
                    band_id: 1,
                    name: "Biken",
                    contact_number: "9800000000",
                    role: "Guitarist",
                    experience: "2 Years",
                    location: "Kathmandu",
                    description: "Looking for band",
                },
                user: { id: 1 },
            };

            const res = mockResponse();

            createRecruitment.mockImplementation((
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
                callback(new Error("Database Error"));
            });

            addRecruitment(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });

    describe("Get Recruitments", () => {

        test("should return all recruitments", () => {

            const req = {};
            const res = mockResponse();

            const recruitments = [{
                id: 1,
                name: "Biken",
            }];

            getAllRecruitments.mockImplementation((callback) => {
                callback(null, recruitments);
            });

            getRecruitments(req, res);

            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(recruitments);

        });

        test("should return database error while fetching recruitments", () => {

            const req = {};
            const res = mockResponse();

            getAllRecruitments.mockImplementation((callback) => {
                callback(new Error("Database Error"));
            });

            getRecruitments(req, res);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });
        describe("Get Single Recruitment", () => {

        test("should return single recruitment", () => {

            const req = {
                params: {
                    id: 1,
                },
            };

            const res = mockResponse();

            const recruitment = {
                id: 1,
                name: "Biken",
            };

            getRecruitmentById.mockImplementation((id, callback) => {

                callback(null, [recruitment]);

            });

            getRecruitment(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith(recruitment);

        });

        test("should return recruitment not found", () => {

            const req = {
                params: {
                    id: 1,
                },
            };

            const res = mockResponse();

            getRecruitmentById.mockImplementation((id, callback) => {

                callback(null, []);

            });

            getRecruitment(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "Recruitment not found",
            });

        });

    });

    describe("Update Recruitment", () => {

        test("should update recruitment successfully", () => {

            const req = {

                params: {
                    id: 1,
                },

                body: {
                    band_id: 1,
                    name: "Biken",
                    contact_number: "9800000000",
                    role: "Drummer",
                    experience: "3 Years",
                    location: "Kathmandu",
                    description: "Updated",
                },

                user: {
                    id: 1,
                },

            };

            const res = mockResponse();

            updateRecruitmentById.mockImplementation((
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

                callback(null, {
                    affectedRows: 1,
                });

            });

            updateRecruitment(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Recruitment updated successfully",
            });

        });

        test("should deny updating another user's recruitment", () => {

            const req = {

                params: {
                    id: 1,
                },

                body: {
                    band_id: 1,
                    name: "Biken",
                    contact_number: "9800000000",
                    role: "Drummer",
                    experience: "3 Years",
                    location: "Kathmandu",
                    description: "Updated",
                },

                user: {
                    id: 1,
                },

            };

            const res = mockResponse();

            updateRecruitmentById.mockImplementation((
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

                callback(null, {
                    affectedRows: 0,
                });

            });

            updateRecruitment(req, res);

            expect(res.status).toHaveBeenCalledWith(403);

            expect(res.json).toHaveBeenCalledWith({
                message: "You can only edit your own recruitment.",
            });

        });

    });

    describe("Delete Recruitment", () => {

        test("should delete recruitment successfully", () => {

            const req = {

                params: {
                    id: 1,
                },

                user: {
                    id: 1,
                },

            };

            const res = mockResponse();

            deleteRecruitmentById.mockImplementation((
                id,
                created_by,
                callback
            ) => {

                callback(null, {
                    affectedRows: 1,
                });

            });

            deleteRecruitment(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Recruitment deleted successfully",
            });

        });

        test("should deny deleting another user's recruitment", () => {

            const req = {

                params: {
                    id: 1,
                },

                user: {
                    id: 1,
                },

            };

            const res = mockResponse();

            deleteRecruitmentById.mockImplementation((
                id,
                created_by,
                callback
            ) => {

                callback(null, {
                    affectedRows: 0,
                });

            });

            deleteRecruitment(req, res);

            expect(res.status).toHaveBeenCalledWith(403);

            expect(res.json).toHaveBeenCalledWith({
                message: "You can only delete your own recruitment.",
            });

        });

    });

});