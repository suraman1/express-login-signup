const { hashPassword} = require("../utils/password");
const { createUser} = require("../repository/auth.repository");
const signup = async (userData) => {
  const hash = await hashPassword(userData.password);
  await createUser(userData.username, userData.email, hash);
  return { message: "Account Created!" };
};

module.exports = signup;