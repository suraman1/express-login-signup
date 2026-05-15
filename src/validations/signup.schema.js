const auth = require('./login.schema');
const signupSchema = {
  username: {
    in: ["body"],
    trim: true,
    notEmpty: {
      errorMessage: "Name can't be empty",
    },
  },
  ...auth,
};

module.exports = signupSchema;
