//File ini Khusus untuk ROUTING
import Express from 'express'
import { createOrder } from '../controller/controller.js'
import { showStats } from '../controller/stats.controller.js'


const router = Express.Router()

router.post('/order', createOrder)
router.get('/stats', showStats)


export default router

