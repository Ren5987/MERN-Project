// const mongoose = require('mongoose')

// mongoose.connect(process.env.DATABASE)
//     .then(() => { console.log("DATABASE CONNECTED SUCCESSFULLY") })
//     .catch((error) => { console.log(error.message) })



const mongoose = require('mongoose');

const connectDB = async () => {
    console.log("Connecting to MongoDB...");

    try {
        if (!process.env.DATABASE) {
            throw new Error("DATABASE variable is missing in .env");
        }

        await mongoose.connect(process.env.DATABASE);

        console.log("✅ DATABASE CONNECTED SUCCESSFULLY");

    } catch (error) {
        console.error("❌ MONGODB CONNECTION FAILED:");
        console.error(error.message);

        throw error;
    }
};

module.exports = connectDB;

