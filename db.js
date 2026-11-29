
const { MongoClient } = require("mongodb");

let db;
let client;

const connectDB = async () => {
    try {
        client = new MongoClient(process.env.MONGO_URI);

        await client.connect();

        db = client.db(
            process.env.DB_NAME || "secure_connect_platform"
        );

        console.log("MongoDB Connected Successfully!");

        return db;

    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);
        throw error;
    }
};

const getDB = () => {
    if (!db) {
        throw new Error("Database is not connected");
    }

    return db;
};

module.exports = {
    connectDB,
    getDB
};
