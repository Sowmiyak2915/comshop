app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.json({ status: "error", message: "User not found" });
  }

  if (user.password !== password) {
    return res.json({ status: "error", message: "Wrong Password" });
  }

  res.json({ status: "success", message: "Login Successful" });
});
app.get("/totalUsers", async (req, res) => {
  const count = await User.countDocuments();
  res.json({ totalUsers: count });
});
app.get("/totalUsers", async (req, res) => {
  const count = await User.countDocuments();
  res.json({ totalUsers: count });
});
app.get("/totalUsers", async (req, res) => {
  const count = await User.countDocuments();
  res.json({ totalUsers: count });
});