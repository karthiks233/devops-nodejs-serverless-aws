const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// 1. Define your "Source of Truth" (In AWS, these would be Environment Variables)
const AUTH_USER = process.env.AUTH_USER || "admin";
const AUTH_PASS = process.env.AUTH_PASS || "mypassword";

// 2. Basic Auth Middleware
const basicAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.setHeader('WWW-Authenticate', 'Basic realm="NodeService"');
    return res.status(401).send("Authentication required.");
  }

  // Auth header looks like: "Basic YWRtaW46cGFzc3dvcmQ="
  const auth = Buffer.from(authHeader.split(' ')[1], 'base64').toString().split(':');
  const user = auth[0];
  const pass = auth[1];

  if (user === AUTH_USER && pass === AUTH_PASS) {
    next();
  } else {
    res.setHeader('WWW-Authenticate', 'Basic realm="NodeService"');
    return res.status(401).send("Invalid credentials.");
  }
};

const SECRET_MESSAGE = process.env.SECRET_MESSAGE || "No secret message found";

app.get("/", (req, res) => {
  res.send("Public Homepage");
});

app.get("/message", (req, res) => {
  res.send(`Secret Message: ${SECRET_MESSAGE}`);
});

// 3. Apply the middleware only to the secret route
app.get("/secret", basicAuth, (req, res) => {
  res.send(`Welcome, ${AUTH_USER}. You have reached the protected area.`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});