const {
    forgotPassword,
    resetPassword,
} = require("../controller/passwordController");

const bcrypt = require("bcrypt");

const {
    findUserByEmail,
    saveOTP,
    updatePassword,
} = require("../model/userModel");

const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/sendEmail");

jest.mock("bcrypt");

jest.mock("../model/userModel", () => ({
    findUserByEmail: jest.fn(),
    saveOTP: jest.fn(),
    updatePassword: jest.fn(),
}));

jest.mock("../utils/generateOTP");
jest.mock("../utils/sendEmail");

const mockResponse = () => {

    const res = {};

    res.status = jest.fn().mockReturnValue(res);

    res.json = jest.fn().mockReturnValue(res);

    return res;

};

describe("Password Controller Tests", () => {

    beforeEach(() => {

        jest.clearAllMocks();

    });

    describe("Forgot Password", () => {

        test("should send reset OTP successfully", async () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                },
            };

            const res = mockResponse();

            generateOTP.mockReturnValue("123456");

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, [{}]);
            });

            saveOTP.mockImplementation((email, otp, expiry, callback) => {
                callback(null);
            });

            sendEmail.mockResolvedValue();

            await forgotPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "OTP sent successfully",
            });

        });

        test("should return email required", async () => {

            const req = {
                body: {},
            };

            const res = mockResponse();

            await forgotPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "Email is required",
            });

        });

        test("should return email not found", async () => {

            const req = {
                body: {
                    email: "abc@gmail.com",
                },
            };

            const res = mockResponse();

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, []);
            });

            await forgotPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "Email not found",
            });

        });

    });    describe("Reset Password", () => {

        test("should reset password successfully", async () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    otp: "123456",
                    password: "Password123",
                },
            };

            const res = mockResponse();

            const user = {
                otp: "123456",
                otp_expiry: new Date(Date.now() + 60000),
            };

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, [user]);
            });

            bcrypt.hash.mockResolvedValue("hashedPassword");

            updatePassword.mockImplementation((email, password, callback) => {
                callback(null);
            });

            await resetPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Password Updated Successfully",
            });

        });

        test("should return user not found", async () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    otp: "123456",
                    password: "Password123",
                },
            };

            const res = mockResponse();

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, []);
            });

            await resetPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "User not found",
            });

        });

        test("should return invalid OTP", async () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    otp: "111111",
                    password: "Password123",
                },
            };

            const res = mockResponse();

            const user = {
                otp: "123456",
                otp_expiry: new Date(Date.now() + 60000),
            };

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, [user]);
            });

            await resetPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "Invalid OTP",
            });

        });

        test("should return OTP expired", async () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    otp: "123456",
                    password: "Password123",
                },
            };

            const res = mockResponse();

            const user = {
                otp: "123456",
                otp_expiry: new Date(Date.now() - 60000),
            };

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, [user]);
            });

            await resetPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "OTP Expired",
            });

        });

        test("should return validation error when fields are missing", async () => {

            const req = {
                body: {},
            };

            const res = mockResponse();

            await resetPassword(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "All fields are required",
            });

        });

    });

});