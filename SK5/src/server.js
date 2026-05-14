import express from 'express'
import budi from './routes/router.js'

const port = 5000
const app = express()

app.use(express.json())
app.use(budi)

app.listen(port, () => {
    console.log(`server ada di http://localhost:${port}`)
})