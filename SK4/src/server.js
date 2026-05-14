import express from "express";
import router from "./router/router.js";

const port = 3030
const app = express()

app.use(express.json())
app.use(router)

app.listen(port, () => {
    console.log(`ayooo chat, this server is running at the http://localhost:${port}`)
})