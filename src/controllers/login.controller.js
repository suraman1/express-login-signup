const loginService = require("../services/login.service")

const loginController = async (req, res) => {
    const result = await loginService(req.body);
    return res.status(200).json({
        status: "success",
        message: "User Logged in successfully",
        data: result
    });
}

module.exports = loginController;