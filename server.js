require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
// const { connectDB } = require("./db");
const { connectDB } = require("./config/db");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(express.json());
app.use(express.static("public"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/notes", require("./routes/noteRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));


app.get("/", (req, res) => {
    res.send("Secure Connect Platform Backend is Running!");
});

// io.on("connection", (socket) => {
//     console.log("User connected:", socket.id);

//     socket.on("disconnect", () => {
//         console.log("User disconnected:", socket.id);
//     });
// });
io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Receive chat message
    socket.on("sendMessage", (data) => {
        socket.on("sendMessage", (data) => {

    if (
        !data ||
        typeof data.message !== "string" ||
        !data.message.trim()
    ) {
        return;
    }

    console.log("Message received:", data.message);

    const chatMessage = {
        message: data.message.trim(),
        senderId: socket.id,
        time: new Date()
    };

    console.log("Broadcasting message to all users");

    io.emit("receiveMessage", chatMessage);
});
        
        if (
            !data ||
            typeof data.message !== "string" ||
            !data.message.trim()
        ) {
            return;
        }

        const chatMessage = {
            message: data.message.trim(),
            senderId: socket.id,
            time: new Date()
        };

        // Send message to all connected users
        console.log("Broadcasting message to all users");
        io.emit("receiveMessage", chatMessage);
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.log("Server Error:", error);
    }
};

startServer();