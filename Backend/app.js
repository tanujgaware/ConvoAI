const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/user");
const passport = require("passport");
const session = require("express-session");
const LocalStrategy = require("passport-local");

const userRoutes=require("./routes/userRoutes.js");
const chatRoutes=require("./routes/chatRoutes.js");



const mongoUrl = "mongodb://127.0.0.1:27017/openai";
async function main() {
    await mongoose.connect(mongoUrl)
};
main().then(() => {
    console.log("Connected");
}).catch(err => {
    console.log(err);
});


const corsOptions = {
    origin: 'http://localhost:5173',
    credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const sessionOptions = {
    secret: "mySecretCode",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 3 * 24 * 60 * 60 * 1000,
        maxAge: 3 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};

app.use(session(sessionOptions));
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser())



app.use("/",userRoutes);
app.use("/",chatRoutes)

//Error handling Middleware
app.use((err, req, res, next) => {
    console.log("Error name:", err.name, err.message);
    let { status = 500, message = "Some Error Occured" } = err;
    res.status(status).json(message);
});

app.listen(3000, () => {
    console.log("Listening on Port 3000");
});