const express = require("express");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");
const passport = require("passport");

const connectDB = require("./config/db");
connectDB();

const app = express();

//Template engine set 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

//Static folder set (public)
app.use(express.static(path.join(__dirname, "public")));


// session
app.use(
    session({
        secret: "secretkey",
        resave: false,
        saveUninitialized: false,
    })
);

// Flash middleware
app.use(flash());

// Passport middleware
require("./config/passport")(passport);
app.use(passport.initialize());
app.use(passport.session());

// GLOBAL flash variables (MOST IMPORTANT)
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});



const routes = require("./routes/pageRoutes");
app.use("/", routes);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});