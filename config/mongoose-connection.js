const mongoose = require('mongoose');

async function connectToDB() {
  mongoose.connect(process.env.DB_CONNECT) // simple, options optional
    .then(() => console.log("Connected to DB"))
    .catch(err => console.error("DB connection error:", err));
}

module.exports = connectToDB;