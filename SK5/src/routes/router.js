import express from 'express'
import { InputBooking } from '../controller/controller.js'

const budi = express.Router()

budi.post('/booking',  InputBooking)


export default budi