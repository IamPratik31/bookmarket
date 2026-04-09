 router.post("/register", async (req, res) => {
  try {
    console.log("Incoming Data:", req.body); // 👈 ADD THIS

    const bcrypt = require("bcryptjs");

    const hashed = await bcrypt.hash(req.body.password, 10);

    const user = new User({
      email: req.body.email,
      password: hashed
    });

    await user.save();

    console.log("User Saved:", user); // 👈 ADD THIS

    res.send("Registered Successfully");

  } catch (err) {
    console.log(err);
    res.status(500).send(err.message);
  }
});