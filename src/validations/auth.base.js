const auth = {
  email: {
    in: ["body"],
    notEmpty: {
      errorMessage: "Email can't be empty",
    },
    isEmail: {
      errorMessage: "Invalid email format",
    },
    normalizeEmail: true,
  },
  password: {
    in: ["body"],
    trim: true,
    notEmpty: {
      errorMessage: "Password can't be empty",
    },
    isLength: {
      options: { min: 8 },
      errorMessage: "Password must be at least 8 characters long.",
    },
  },
};

module.exports = auth;