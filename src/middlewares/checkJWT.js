const { auth } = require("express-oauth2-jwt-bearer");

const checkJWT = auth({
  issuerBaseURL: `https://${process.env.AUTHO_DOMAIN}`,
  audience: process.env.AUTHO_AUDIENCE
});