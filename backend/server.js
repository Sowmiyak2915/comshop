const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/register", (req, res) => {
  const { name, email, password } =
    req.body;

  console.log(name, email, password);

  res.json({
    message:
      "User Registered Successfully",
  });
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  console.log(email, password);

  res.json({
    message: "Login Successful",
  });
});

app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});