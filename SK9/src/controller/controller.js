import { simpanan } from "../config/simpanan.js";
import { Regular, Member, VIP } from "../modles/order.js";
import { paymentFee, howMuchIsThePaymentFee } from "../utils/paymentFee.js";
import statusTransaction from "../utils/status.js";
import Voucher from "../utils/voucher.js";

export const createOrder = (req, res) => {
    try {
        const { customerName, customerType, paymentMethod, productList, voucher } = req.body

        if (!customerName || !customerType || !paymentMethod || !productList) {
            return res.status(400).json({
                message: `something's is missing... please check again`
            })
        }

        if (customerType !== 'Regular' && customerType !== 'Member' && customerType !== 'VIP') {
            return res.status(400).json({
                message: `${customerType} is not a real type... please check again`
            })
        }

        if (paymentMethod !== 'Cash' && paymentMethod !== 'E-Wallet' && paymentMethod !== 'Transfer') {
            return res.status(400).json({
                message: `${paymentMethod} is not a real method... please check again`
            })
        }
        if (productList.every((item) => item.price < 0 && item.quantity < 0) && productList == null) {
            return res.status(400).json({
                message: `wadehek... please check again`
            })
        }

        const orderMap = { Regular, Member, VIP }
        const selectedOrder = orderMap[customerType]

        if (!selectedOrder) {
            return res.status(400).json({
                message: `${customerType}. really? are you sure?`
            })
        }

        const order = new selectedOrder(customerType, paymentMethod, productList)
        const totalProduk = order.calculateTotalProduk(customerType, paymentMethod, productList)
        const afterCustomerDiscount = order.calculateCustomerDiscount()


        const finalPrice = paymentFee(paymentMethod, afterCustomerDiscount)
        const paymentFeeing = howMuchIsThePaymentFee(paymentMethod, totalProduk)
        const status = statusTransaction(finalPrice)
        const priceWithVoucher = Voucher(finalPrice, voucher)

        const newOrder = {
            customerName,
            customerType,
            totalProduk,
            afterCustomerDiscount,
            paymentFeeing,
            finalPrice,
            status,
            priceWithVoucher
        }

        simpanan.push(newOrder)

        return res.status(201).json({
            message: `berhasil Mengorder`,
            newOrder
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}
