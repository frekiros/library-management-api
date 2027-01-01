const express = require("express");
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to the Library Management System API",
    endpoints: {
      books: "/api/books",
      members: "/api/members"
    }
  });
});

app.use("/api/books", bookRoutes);
app.use("/api/members", memberRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
