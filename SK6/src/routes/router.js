import express from 'express'
import { Transfer } from '../controller/controller.js'

const router = express.Router()

router.post('/transfer', Transfer)


export default router