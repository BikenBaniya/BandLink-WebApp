const {
    registerUser,
    loginUser,
    getProfile,
    updateProfile,
} = require("../controller/userController");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const {
    createUser,
    findUserByEmail,
    getUserById,
    updateUserProfile,
} = require("../model/userModel");

jest.mock("bcrypt");
jest.mock("jsonwebtoken");

jest.mock("../model/userModel", () => ({
    createUser: jest.fn(),
    findUserByEmail: jest.fn(),
    getUserById: jest.fn(),
    updateUserProfile: jest.fn(),
}));

const mockResponse = () => {
    const res = {};

    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);

    return res;
};

describe("User Controller Tests", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("Register User", () => {

        test("should register user successfully", async () => {

            const req = {
                body: {
                    name: "Biken",
                    email: "biken@gmail.com",
                    password: "Password123",
                },
                file: null,
            };

            const res = mockResponse();

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, []);
            });

            bcrypt.hash.mockResolvedValue("hashedPassword");

            createUser.mockImplementation((
                name,
                email,
                password,
                image,
                callback
            ) => {
                callback(null);
            });

            await registerUser(req, res);

            expect(res.status).toHaveBeenCalledWith(201);

            expect(res.json).toHaveBeenCalledWith({
                message: "Account Created Successfully",
            });

        });

        test("should return email already exists", async () => {

            const req = {
                body: {
                    name: "Biken",
                    email: "biken@gmail.com",
                    password: "Password123",
                },
                file: null,
            };

            const res = mockResponse();

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, [{}]);
            });

            await registerUser(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "Email already exists",
            });

        });

        test("should return validation error", async () => {

            const req = {
                body: {
                    name: "",
                    email: "",
                    password: "",
                },
            };

            const res = mockResponse();

            await registerUser(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "All fields are required",
            });

        });

    });
        describe("Login User", () => {

        test("should login successfully", async () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    password: "Password123",
                },
            };

            const res = mockResponse();

            const user = {
                id: 1,
                email: "biken@gmail.com",
                password: "hashedPassword",
                is_verified: 1,
            };

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, [user]);
            });

            bcrypt.compare.mockResolvedValue(true);

            jwt.sign.mockReturnValue("fakeToken");

            await loginUser(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Login Successful",
                token: "fakeToken",
                user,
            });

        });

        test("should return email not registered", async () => {

            const req = {
                body: {
                    email: "test@gmail.com",
                    password: "Password123",
                },
            };

            const res = mockResponse();

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, []);
            });

            await loginUser(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "Email is not registered",
            });

        });

        test("should return invalid password", async () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    password: "WrongPassword",
                },
            };

            const res = mockResponse();

            const user = {
                id: 1,
                email: "biken@gmail.com",
                password: "hashedPassword",
                is_verified: 1,
            };

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, [user]);
            });

            bcrypt.compare.mockResolvedValue(false);

            await loginUser(req, res);

            expect(res.status).toHaveBeenCalledWith(401);

            expect(res.json).toHaveBeenCalledWith({
                message: "Invalid Password",
            });

        });

        test("should return email not verified", async () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    password: "Password123",
                },
            };

            const res = mockResponse();

            const user = {
                id: 1,
                email: "biken@gmail.com",
                password: "hashedPassword",
                is_verified: 0,
            };

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, [user]);
            });

            await loginUser(req, res);

            expect(res.status).toHaveBeenCalledWith(403);

            expect(res.json).toHaveBeenCalledWith({
                message: "Please verify your email before logging in.",
            });

        });

    });    describe("Get Profile", () => {

        test("should get profile successfully", () => {

            const req = {
                user: {
                    id: 1,
                },
            };

            const res = mockResponse();

            const user = {
                id: 1,
                name: "Biken",
                email: "biken@gmail.com",
            };

            getUserById.mockImplementation((id, callback) => {
                callback(null, [user]);
            });

            getProfile(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith(user);

        });

        test("should return user not found", () => {

            const req = {
                user: {
                    id: 1,
                },
            };

            const res = mockResponse();

            getUserById.mockImplementation((id, callback) => {
                callback(null, []);
            });

            getProfile(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "User not found",
            });

        });

    });

    describe("Update Profile", () => {

        test("should update profile successfully", () => {

            const req = {

                user: {
                    id: 1,
                },

                body: {
                    name: "Biken",
                    phone: "9800000000",
                    address: "Hetauda",
                    bio: "Singer",
                },

                file: null,

            };

            const res = mockResponse();

            updateUserProfile.mockImplementation((
                id,
                name,
                phone,
                address,
                bio,
                image,
                callback
            ) => {

                callback(null);

            });

            updateProfile(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Profile updated successfully",
            });

        });

        test("should return server error while updating profile", () => {

            const req = {

                user: {
                    id: 1,
                },

                body: {
                    name: "Biken",
                    phone: "9800000000",
                    address: "Hetauda",
                    bio: "Singer",
                },

                file: null,

            };

            const res = mockResponse();

            updateUserProfile.mockImplementation((
                id,
                name,
                phone,
                address,
                bio,
                image,
                callback
            ) => {

                callback(new Error("Database Error"));

            });

            updateProfile(req, res);

            expect(res.status).toHaveBeenCalledWith(500);

            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });

});