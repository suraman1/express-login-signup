const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const router = require("./routes/routes");
const PORT = process.env.PORT;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(router);

app.listen(PORT, () => {
  console.log(`The server is running on port ${PORT}`);
});

process.on('uncaughtException', (error) => {
    console.error(`Unexpected error occured. ${error}`);
    process.exit(1);    
})