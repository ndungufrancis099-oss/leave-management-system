import express from "express";
//import express from "express";

const app = express();
const PORT = 3035;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is working!");
});

app.listen(PORT, () => {
  console.log(`Server running on port :http://localhost:${PORT}`);
});