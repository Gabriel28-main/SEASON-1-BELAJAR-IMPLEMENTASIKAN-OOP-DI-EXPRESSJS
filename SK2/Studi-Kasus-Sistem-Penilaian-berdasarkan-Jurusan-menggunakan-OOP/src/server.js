import express from 'express'
import router from './routes/router.js'
import cors from 'cors'


const app = express()
const port = 8080

app.use(cors({
    origin: 'http://localhost:3000'
}))

app.use(express.json())
app.use(router)


app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`)
})
