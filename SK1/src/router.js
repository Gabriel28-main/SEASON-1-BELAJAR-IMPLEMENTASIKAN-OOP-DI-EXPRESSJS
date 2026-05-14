import express from 'express'
import orderList from './order.js'
import { DineIn, TakeAway } from './controller.js'

const router = express.Router()

router.post('/order', (req, res) => {
    try {
        const { type, customerName, totalPrice } = req.body

        let order

        if (type === "DineIn") {
            order = new DineIn(customerName, totalPrice, 1)
        } else if (type === "TakeAway") {
            order = new TakeAway(customerName, totalPrice)
        } else {
            return res.status(400).json({
                status: "error",
                message: "Tipe order tidak valid"
            })
        }

        const actualPrice = order.calculateTotal()

        orderList.push({
            type,
            customerName,
            totalPrice,
            actualPrice
        })

        res.status(201).json({
            status: "success",
            message: "Pesanan berhasil dibuat",
            data: {
                type,
                customerName,
                totalPrice,
                actualPrice
            }
        })

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        })
    }
})

router.get('/order', (req, res) => {
    res.status(200).json({
        orderList
    })
})

export default router