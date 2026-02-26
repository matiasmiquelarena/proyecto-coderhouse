import app from "./app.js";
import mongoose from "mongoose";

const PORT = 8080;

mongoose.connect("mongodb://localhost:27017/ecommerce")
  .then(() => console.log("Base de datos conectada"))
  .catch(err => console.log(err));

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});