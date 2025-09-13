const Router=require("express");
const user=require("../controllers/userControllers");
const router=Router();
router.route("/signup").post(user.signup);
router.route("/login").post(user.login);
router.route("/isAuthenticated").get(user.isAuthenticated);
router.route("/logout").get(user.logout);

module.exports=router;
