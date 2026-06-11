const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();
const cors = require("cors");


const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", require("./routes/auth"));
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));
app.use("/api/products", require("./routes/ProductRoutes"));
app.get("/", (req, res) => {
  res.send("Server Running");
});
app.use("/api/orders", require("./routes/OrderRoutes"));
app.listen(5000, () => {
  console.log("Server Started");
});