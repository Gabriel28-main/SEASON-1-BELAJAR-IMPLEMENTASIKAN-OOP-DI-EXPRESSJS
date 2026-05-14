// FILE INI KHUSUS UNTUK MENJALANKAN SERVER

import app from "./app.js";

const port = 5000

app.listen(port, () => {
    console.log(`SERVER BERLARI DI http://localhost:${port}`)
})

