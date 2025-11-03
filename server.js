const express = require('express');
const app = express();
const debug = require('debug')("development:port")

const dotenv = require('dotenv');
dotenv.config({ quiet: true })
const path = require('path');
const port = process.env.PORT;
const cookieParser = require('cookie-parser')

const db = require('./config/mongoose-connection');
db();
const ownersRoute = require('./routes/owners.routes');
const productsRoute = require('./routes/products.routes');
const usersRoute = require('./routes/users.route')

app.set("view engine", "ejs");
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, 'public')))
app.use(cookieParser())

app.use("/owners" , ownersRoute);
app.use("/products" , productsRoute);
app.use("/users" , usersRoute);


app.listen(port, (req, res) => {
  debug(`your server is running in the port ${port}`)
})