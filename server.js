import express from "express";
import jwt from "jsonwebtoken";
// import { user, PRIVATE_KEY, tokenValidated } from "./config/auth.js";

const PORT = 8081;

const app = express();
app.use(express.json())

app.get("/", (_, res) =>
  res.status(200).json({
    message: "Public route",
  })
);

app.get("/login", (req, res) => {
  const [, hash] = req.headers.authorization?.split(" ") || [" ", " "];
  const [email, password] = Buffer.from(hash, "base64").toString().split(":");

  try {
    const correctPassword =
      email === "nicodemos@gmail.com" && password === "192837";

    if (!correctPassword)
      return res.status(401).send("Invalid email or password");

    const token = jsonwebtoken.sign(
      { user: JSON.stringify(user) },
      PRIVATE_KEY,
      { expiresIn: "60m" }
    );

    return res.status(200).json({ data: { user, token } });
  } catch (error) {
    console.error(error);
    return res.send(error);
  }
});

app.listen(PORT, () => {
    console.log(`Server oppened on port ${PORT}`);
})