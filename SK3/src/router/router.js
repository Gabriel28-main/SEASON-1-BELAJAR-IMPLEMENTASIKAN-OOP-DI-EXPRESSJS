import express from 'express'
import { Regular, Member, VIP } from '../controller/controller.js'
import budiLapar from '../../budiMakanNasi.js'

const router = express.Router()

router.post('/checkout', (req, res) => {
    try {
        const { customerName, customerType, items } = req.body

        if (!customerName || !customerType || !items) {
            return res.status(400).json({
                status: 'error',
                message: 'Semua field wajib diisi'
            })
        }

        if (!Array.isArray(items)) {
            return res.status(400).json({
                status: 'error',
                message: 'items harus berupa array'
            })
        }

        for (let item of items) {
            if (!item.name || typeof item.price !== 'number' || item.price < 0) {
                return res.status(400).json({
                    status: 'error',
                    message: 'format item tidak valid'
                })
            }
        }

        let order

        if (customerType === 'Regular') {
            order = new Regular(customerName, customerType, items)
        } else if (customerType === 'Member') {
            order = new Member(customerName, customerType, items)
        } else if (customerType === 'VIP') {
            order = new VIP(customerName, customerType, items)
        } else {
            return res.status(400).json({
                status: 'error',
                message: 'customerType tidak valid'
            })
        }


        const totalPrice = order.getTotalPrice()
        const finalPrice = order.calculateTotal()


        budiLapar.push({
            customerName,
            customerType,
            items,
            totalPrice,
            finalPrice
        })

        res.status(201).json({
            customerName,
            customerType,
            totalPrice,
            finalPrice
        })

    } catch (error) {
        res.status(500).json({
            message: 'something went wrong'
        })
    }
})

export default router