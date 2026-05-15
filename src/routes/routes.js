const express = require("express");
const signupSchema = require("../validations/signup.schema");
const loginSchema = require("../validations/login.schema");
const validate = require("../middlewares/validate");
const loginController = require("../controllers/login.controller");
const signupController = require("../controllers/signup.controller");
const auth = require("../validations/login.schema");
const { checkSchema } = require("express-validator");
const router = express.Router();

router.post("/signup", checkSchema(signupSchema), validate, loginController);
router.post("/login", checkSchema(loginSchema), validate, signupController);

module.exports = router;