const EventEmitter = require("events");

const eventEmitter = new EventEmitter();

eventEmitter.on("noteCreated", (note) => {
    console.log("========== EVENT TRIGGERED ==========");
    console.log("New Note Created Successfully!");
    console.log("Note Title:", note.title);
    console.log("User ID:", note.userId);
    console.log("=====================================");
});

module.exports = eventEmitter;
