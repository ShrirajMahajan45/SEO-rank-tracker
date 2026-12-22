import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/db/db.js";

// connecting DB
connectDB();

const PORT = process.env.PORT || 3000;

// starting server
app.listen(PORT, () => {
  console.log(`server is running on port: ${PORT}`);
});
