
const express = require("express");
const bodyParser = require("body-parser");
const authRouter = require("./routes/auth");
const tasksRouter = require("./routes/tasks");

const PORT = process.env.PORT || 3000;

const app = express();
app.use(bodyParser.json());

app.use("/login", authRouter);
app.use("/tasks", tasksRouter);

app.get("/", (req, res) => res.json({ status: "ok" }));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
