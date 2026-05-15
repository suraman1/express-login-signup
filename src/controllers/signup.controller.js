const signupService = require("../services/signup.service");

const signupController = async (req, res) => {
    const result = await signupService.signup(req.body);
    return res.status(201).json({
      status: "success",
      message: "User created successfully",
      data: result,
    });
};

module.exports = signupController;
