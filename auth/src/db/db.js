const mongoose = require('mongoose')
require('dotenv').config()

async function connectDB(uri = process.env.MONGODB_URI){
    try {
        // Check if we already have a connection
        if (mongoose.connection.readyState === 1) {
            // If the current connection URI matches what we want, reuse it
            if (mongoose.connection.client.s.url === uri) {
                return;
            }
            // Otherwise, close the existing connection
            await mongoose.disconnect();
        }
        
        await mongoose.connect(uri)
        console.log("Connected to MongoDB😊.")
    } catch(err) {
        console.error("Database connection failed", err)
        throw err
    }
}

module.exports = connectDB