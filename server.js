const express = require("express");
const { PORT } = require("./config/config");
const apiRoutes = require("./routes/api.routes");
const errorHandler = require("./middleware/errorHandler.js");

const app = express();

app.use(express.json());
app.use("/api", apiRoutes);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
