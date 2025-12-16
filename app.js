const express = require("express");

const app = express();
const port = 3000;

// Middleware for processing JSON request bodies
app.use(express.json());

// a middleware for all paths to show in console the current path, method and date
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleDateString()}] ${req.method} ${req.url}`);
  next();
});

// a path for the home page
app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to the Home page!</h1>");
});

// a specific middleware for path "/admin"
// it checks if we added the parameter user=admin
// if the path didn't has such parameter, or if the parameter is not "user=admin" it prints "Access Denied"
// else (the parameter is "user=admin") it prints Welcome to the Admin page
app.get(
  "/admin",
  (req, res, next) => {
    const { user } = req.query;
    if (!user || user != "admin") res.status(403).send("Access Denied!!");
    else next();
  },
  (req, res) => {
    res.status(200).send("<h1>Welcome to the Admin page!</h1>");
  }
);

// a path for the public page
app.get("/public", (req, res) => {
  res.status(200).send("<h1>Public Page!</h1>");
});

// Start the server
app.listen(port, () => {
  console.log(`The application is running on port ${port}`);
});
