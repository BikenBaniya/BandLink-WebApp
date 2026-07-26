const {
    sendOTP,
    verifyOTP,
} = require("../controller/otpController");

const {
    findUserByEmail,
    saveOTP,
    verifyUser,
} = require("../model/userModel");

const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/sendEmail");

jest.mock("../model/userModel", () => ({
    findUserByEmail: jest.fn(),
    saveOTP: jest.fn(),
    verifyUser: jest.fn(),
}));

jest.mock("../utils/generateOTP");
jest.mock("../utils/sendEmail");

const mockResponse = () => {
    const res = {};
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
};

describe("OTP Controller Tests", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("Send OTP", () => {

        test("should send OTP successfully", async () => {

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

            await sendOTP(req, res);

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

            await sendOTP(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "Email is required",
            });

        });

        test("should return user not found", async () => {

            const req = {
                body: {
                    email: "abc@gmail.com",
                },
            };

            const res = mockResponse();

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, []);
            });

            await sendOTP(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "User not found",
            });

        });

    });    describe("Verify OTP", () => {

        test("should verify OTP successfully", () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    otp: "123456",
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

            verifyUser.mockImplementation((email, callback) => {
                callback(null);
            });

            verifyOTP(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Email Verified Successfully",
            });

        });

        test("should return invalid OTP", () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    otp: "111111",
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

            verifyOTP(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "Invalid OTP",
            });

        });

        test("should return OTP expired", () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    otp: "123456",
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

            verifyOTP(req, res);

            expect(res.status).toHaveBeenCalledWith(400);

            expect(res.json).toHaveBeenCalledWith({
                message: "OTP Expired",
            });

        });

        test("should return user not found", () => {

            const req = {
                body: {
                    email: "biken@gmail.com",
                    otp: "123456",
                },
            };

            const res = mockResponse();

            findUserByEmail.mockImplementation((email, callback) => {
                callback(null, []);
            });

            verifyOTP(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "User not found",
            });

        });

    });

});