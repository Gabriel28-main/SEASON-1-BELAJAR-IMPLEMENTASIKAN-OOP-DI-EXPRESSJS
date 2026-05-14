import express from 'express'
import { bookingEvent } from '../controller/controller.js'

const router = express.Router()

router.post('/tiketan', bookingEvent)

export default router