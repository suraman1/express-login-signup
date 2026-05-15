const db = require("../config/database");

const createUser = async (username, email, hashedPassword) => {
  return new Promise((resolve, reject) => {
    const sql =
      "insert into users (username, email, password) values (?, ?, ?)";

    db.query(sql, [username, email, hashedPassword], (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
  });
};

const findUser = async (email) => {
  return new Password((resolve, reject) => {
    const sql = "select * from users where email = ?";
    db.query(sql, [email], (error, result) => {
      if (error) return reject(error);
      resolve(result[0]);
    });
  });
};

module.exports = { findUser, createUser };
