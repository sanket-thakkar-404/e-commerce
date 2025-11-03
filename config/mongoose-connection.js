const mongoose = require('mongoose');
const config = require('config')
const debug = require('debug')('development:mongoose');

async function connectToDB() {
  await mongoose.connect(`${config.get("DB_CONNECT")}/ecommerce`)
    .then(() => debug('Connected to DB'))
    .catch(err => debug('DB connection error:', err));
}

module.exports = connectToDB;