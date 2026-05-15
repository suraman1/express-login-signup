const { findUser } = require("../repository/auth.repository");

const login = async (userData) => {
  const user = await findUser(userData.username);
  if (!user) return { success: false };
  const valid = await compare(userData.password, user.password);
  if (!valid) return { success: false };
  return { success: true, user };
};
module.exports = login;
