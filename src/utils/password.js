const bcrypt = require("bcrypt");

const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

const compare = async (plainPassword, hasedPassword) => {
  return await bcrypt.compare(plainPassword, hasedPassword);
};

module.exports = { hashPassword, compare };
