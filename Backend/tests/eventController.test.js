const {
    addEvent,
    getEvents,
    getEvent,
    updateEvent,
    deleteEvent,
} = require("../controller/eventController");

const {
    createEvent,
    getAllEvents,
    getEventById,
    updateEventById,
    deleteEventById,
} = require("../model/eventModel");

jest.mock("../model/eventModel", () => ({
    createEvent: jest.fn(),
    getAllEvents: jest.fn(),
    getEventById: jest.fn(),
    updateEventById: jest.fn(),
    deleteEventById: jest.fn(),
}));

const mockResponse = () => {

    const res = {};

    res.status = jest.fn().mockReturnValue(res);

    res.json = jest.fn().mockReturnValue(res);

    return res;

};

describe("Event Controller Tests", () => {

    beforeEach(() => {

        jest.clearAllMocks();

    });

    describe("Create Event", () => {

        test("should create event successfully", () => {

            const req = {

                body: {
                    title: "BandLink Live",
                    event_date: "2026-07-10",
                    event_time: "7 PM",
                    description: "Music Festival",
                },

                file: null,

            };

            const res = mockResponse();

            createEvent.mockImplementation((
                title,
                event_date,
                event_time,
                poster,
                description,
                callback
            ) => {

                callback(null);

            });

            addEvent(req, res);

            expect(res.status).toHaveBeenCalledWith(201);

            expect(res.json).toHaveBeenCalledWith({
                message: "Event created successfully",
            });

        });

        test("should return database error while creating event", () => {

            const req = {

                body: {
                    title: "BandLink Live",
                    event_date: "2026-07-10",
                    event_time: "7 PM",
                    description: "Music Festival",
                },

                file: null,

            };

            const res = mockResponse();

            createEvent.mockImplementation((
                title,
                event_date,
                event_time,
                poster,
                description,
                callback
            ) => {

                callback(new Error("Database Error"));

            });

            addEvent(req, res);

            expect(res.status).toHaveBeenCalledWith(500);

            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });

    describe("Get Events", () => {

        test("should return all events", () => {

            const req = {};

            const res = mockResponse();

            const events = [

                {
                    id: 1,
                    title: "BandLink Live",
                },

            ];

            getAllEvents.mockImplementation((callback) => {

                callback(null, events);

            });

            getEvents(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith(events);

        });

        test("should return database error while fetching events", () => {

            const req = {};

            const res = mockResponse();

            getAllEvents.mockImplementation((callback) => {

                callback(new Error("Database Error"));

            });

            getEvents(req, res);

            expect(res.status).toHaveBeenCalledWith(500);

            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });
        describe("Get Single Event", () => {

        test("should return single event", () => {

            const req = {
                params: {
                    id: 1,
                },
            };

            const res = mockResponse();

            const event = {
                id: 1,
                title: "BandLink Live",
            };

            getEventById.mockImplementation((id, callback) => {

                callback(null, [event]);

            });

            getEvent(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith(event);

        });

        test("should return event not found", () => {

            const req = {
                params: {
                    id: 1,
                },
            };

            const res = mockResponse();

            getEventById.mockImplementation((id, callback) => {

                callback(null, []);

            });

            getEvent(req, res);

            expect(res.status).toHaveBeenCalledWith(404);

            expect(res.json).toHaveBeenCalledWith({
                message: "Event not found",
            });

        });

    });

    describe("Update Event", () => {

        test("should update event successfully", () => {

            const req = {

                params: {
                    id: 1,
                },

                body: {
                    title: "Updated Event",
                    event_date: "2026-07-20",
                    event_time: "8 PM",
                    description: "Updated Description",
                },

                file: null,

            };

            const res = mockResponse();

            updateEventById.mockImplementation((
                id,
                title,
                event_date,
                event_time,
                poster,
                description,
                callback
            ) => {

                callback(null);

            });

            updateEvent(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Event updated successfully",
            });

        });

        test("should return database error while updating event", () => {

            const req = {

                params: {
                    id: 1,
                },

                body: {
                    title: "Updated Event",
                    event_date: "2026-07-20",
                    event_time: "8 PM",
                    description: "Updated Description",
                },

                file: null,

            };

            const res = mockResponse();

            updateEventById.mockImplementation((
                id,
                title,
                event_date,
                event_time,
                poster,
                description,
                callback
            ) => {

                callback(new Error("Database Error"));

            });

            updateEvent(req, res);

            expect(res.status).toHaveBeenCalledWith(500);

            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });

    describe("Delete Event", () => {

        test("should delete event successfully", () => {

            const req = {

                params: {
                    id: 1,
                },

            };

            const res = mockResponse();

            deleteEventById.mockImplementation((id, callback) => {

                callback(null);

            });

            deleteEvent(req, res);

            expect(res.status).toHaveBeenCalledWith(200);

            expect(res.json).toHaveBeenCalledWith({
                message: "Event deleted successfully",
            });

        });

        test("should return database error while deleting event", () => {

            const req = {

                params: {
                    id: 1,
                },

            };

            const res = mockResponse();

            deleteEventById.mockImplementation((id, callback) => {

                callback(new Error("Database Error"));

            });

            deleteEvent(req, res);

            expect(res.status).toHaveBeenCalledWith(500);

            expect(res.json).toHaveBeenCalledWith({
                message: "Database Error",
            });

        });

    });

});