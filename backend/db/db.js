const mongoose = require('mongoose');

function connectDB() {
    const MONGO_URI = process.env.MONGO_URI;
    mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB successfully');
    })
    .catch((err) => {
        console.error('Failed to connect to MongoDB', err);
    });
}

module.exports = connectDB;