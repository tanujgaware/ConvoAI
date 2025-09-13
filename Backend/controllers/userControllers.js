const User = require("../models/user");
const passport = require("passport");
const ExpressError = require("../ExpressError.js");
const signupSchema = require("../utils/signupSchema.js");
const loginSchema = require("../utils/loginSchema.js");

function isLoggedIn(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    throw new ExpressError(401, "Access Denied");
};

function wrapAsync(fn) {
    return function (req, res, next) {
        fn(req, res, next).catch((err) => next(err));
    };
};

const signup= wrapAsync(async (req, res) => {
    let signupData = req.body
    let { error } = signupSchema.validate(signupData);
    if (error) {
        throw new ExpressError(400, error);
    }
    let { email, username, password } = req.body;
    const newUser = new User({ email, username });
    await User.register(newUser, password);
    res.status(200).json({ user: req.user, message: "User registered" });
});

const isAuthenticated= (req, res) => {
    if (req.isAuthenticated()) {
        // console.log(req.user)
        return res.status(200).json({ user: req.user });
    } else {
        // console.log("User Not logged in")
        return res.status(200).json({ user: null });
    }
};

const login = [
  (req, res, next) => {
    const { error } = loginSchema.validate(req.body);
    if (error) throw new ExpressError(400, error.message);
    next();
  },
  (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
      if (err) return next(err);
      if (!user) {
        throw new ExpressError(401, "Invalid username or password");
      }
      req.logIn(user, (err) => {
        if (err) return next(new ExpressError(500, "Login failed"));
        res.status(200).json({
          message: "User Successfully Logged In",
          user: req.user,
        });
      });
    })(req, res, next);
  },
];


const logout=[isLoggedIn,(req, res) => {
    req.logout((err) => {
        if (err) {
            return res.status(500).json({ message: "Logout failed" });
        }
        // req.session.destroy();
        res.status(200).json({ message: "Logged Out Successfully" });
    })
}];

module.exports={signup,isAuthenticated,login,logout};