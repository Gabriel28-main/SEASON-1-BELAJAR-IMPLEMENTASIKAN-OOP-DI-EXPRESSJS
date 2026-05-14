import { disimpanaja } from "../disimpanaja.js"
import { Regular, VIP, VVIP } from "../modles/tiket.js"
import { paymenting } from "../utils/paymenting.js"
import { Promo } from "../utils/promo.js"

export const bookingEvent = (req, res) => {
    try {
        // 1. Request Informasi dari Body
        const { name, ticketType, quantity, paymentMethod, promo } = req.body

        // 2. Validasi Input
        if (!name || !ticketType || quantity == null || !paymentMethod) {
            return res.status(400).json({
                message: `something's wrong, try again`
            })
        }

        // 3. Validasi Tipe dan Jumlah dari Quantity
        if (quantity < 1 && typeof quantity !== "number") {
            return res.status(400).json({
                message: `Do you want to buy the ticket? or not?`
            })
        }

        // 4. Validasi Tipe Tiket
        if (ticketType !== 'Regular' && ticketType !== 'VIP' && ticketType !== 'VVIP') {
            return res.status(400).json({
                message: `${ticketType} is not a real Ticket TYPE tuh`
            })
        }

        // 5. Validasi Metode Pembayaran
        if (paymentMethod !== 'Cash' && paymentMethod !== 'E-Wallet' && paymentMethod !== 'Transfer') {
            return res.status(400).json({
                message: `couldn't use ${paymentMethod} to pay`
            })
        }

        // 6. Mapping Tiket
        const tiketMap = { Regular, VIP, VVIP }
        const SelectedTiket = tiketMap[ticketType]

        if (!SelectedTiket) {
            return res.status(400).json({
                message: `${ticketType}. bruh, what on earth is that?`
            })
        }

        // 7. Menentukan Harga
        const tiket = new SelectedTiket(name, ticketType, quantity, paymentMethod)
        const firstTotalPrice = tiket.CalculateTotal()
        const secondTotalPrice = Promo(firstTotalPrice, promo)
        const finalPrice = paymenting(secondTotalPrice, paymentMethod)

        //simpan
        disimpanaja.push({
            name,
            ticketType,
            quantity,
            secondTotalPrice,
            finalPrice
        })

        return res.status(201).json({
            message: 'berhasil Booking Tiket',
            disimpanaja
        })

    } catch (error) {
        return res.status(500).json({
            message: 'something is wrong',
            error: error.message
        })
    }
} 