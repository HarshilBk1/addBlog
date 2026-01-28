const passport = require("passport");
const user = require("../models/user");
const bcrypt = require("bcrypt");
const blog = require("../models/blog");

// show dashboard (index.ejs)
exports.showIndex = (req, res) => {
    res.render("index");
};

exports.showSignin = (req, res) => {
    res.render("signin");
};

exports.showSignup = (req, res) => {
    res.render("signup");
};
exports.showAddBlog = (req, res) => {
    if (!req.user) {
        return res.redirect("/signin");
    }
    res.render("addBlog"); // aa page ma form che
};
exports.addBlog = async (req, res) => {

    try {
        // console.log("BLOG BODY ", req.body);
        // console.log("LOGGED USER ", req.user);

        if (!req.user) {
            return res.redirect("/signin");
        }

        const { title, description } = req.body;

        if (!title || !description) {
            return res.send("All fields required");
        }

        await blog.create({
            title,
            description,
            user: req.user._id,
        });

        req.flash("success", "Blog added successfully!");
        res.redirect("/");
    } catch (error) {
        console.error(error);
        res.send("Blog not added");
    }


};

exports.signupUser = async (req, res) => {

    if (!req.body || Object.keys(req.body).length === 0) {
        console.error("ERROR: req.body is empty or undefined!");
        return res.status(400).send("Registration failed: Form data not received by server. Please restart the server and try again.");
    }

    const { name, email, password } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);

    await user.create({
        name,
        email,
        password: hashPassword
    });

    req.flash("success", "registration successful! Please login.");

    res.redirect("/signin");

};


exports.loginUser = passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/signin",
    successFlash: "login SuccessFully",
    errorFash: "login failed"
});

exports.blogDetails = async (req, res) => {
    try {
        if (!req.user) {
            return res.redirect("/signin");
        }
        const blogs = await blog.find({ user: req.user._id })
            .sort({ createdAt: -1 });
        res.render("blogDetails", { blogs });

    } catch (error) {
        console.error(error);
        res.send("Error fetching blogs");
    }
};

exports.logoutUser = (req, res) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "Logout successful!");
        res.redirect("/signin");
    });
};