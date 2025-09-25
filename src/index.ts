import dotenv from "dotenv";
import { app } from "./server";
dotenv.config();
const port = process.env.PORT || 3150;
app.listen(port, () => {
    console.log(`Escuchando en el puerto ${port}`);
});
app.on("error", (err) => {
    console.error(err);
});