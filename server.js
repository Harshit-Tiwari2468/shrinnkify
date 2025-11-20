const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const apiRouter = require("./routes/api.js");
const webRouter = require("./routes/web.js");

dotenv.config();

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/api", apiRouter);
app.use("/", webRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
