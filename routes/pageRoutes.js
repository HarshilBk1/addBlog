const express = require("express");
const router = express.Router();

const pageController = require("../controllers/pageController");
const { isAuth } = require("../middleware/authMiddleware");


//DashBord
router.get("/", isAuth, pageController.showIndex);

// GET signin page
router.get("/signin", pageController.showSignin);

//showSignup Page 
router.get("/signup", pageController.showSignup);


//auth
router.post("/signin", pageController.loginUser);
router.post("/signup", pageController.signupUser);
router.get("/logout", pageController.logoutUser);

//add Blog
router.get("/addBlog", pageController.showAddBlog);
// save blog
router.post("/addBlog", pageController.addBlog);


//show Blogs
router.get("/blogDetails", isAuth, pageController.blogDetails);


module.exports = router;
