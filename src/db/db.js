const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect("mongodb+srv://anand:Anand123@cluster0.tcqc73d.mongodb.net/halley")

    console.log("MongoDB connected successfully");
}

module.exports = connectDB;