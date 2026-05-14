//FILE INI KHUSUS UNTUK MENJALANKAN FUNGSI EXPRESS UNTUK MENJALANKAN FUNGSI LAIN

import Express from 'express'
import router from './routes/router.js'

const app = Express()

app.use(Express.json())
app.use(router)


export default app