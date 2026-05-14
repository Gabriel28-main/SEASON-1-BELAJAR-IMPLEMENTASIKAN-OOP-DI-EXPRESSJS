import { simpanan } from "../didibudi.js"
import { Promo } from "../utils/promo.js"
import { Regular, Express, SameDay } from "../models/service.js"

const Service = (req, res) => {
    try {
        const { name, serviceType, weight, distanceType, promo } = req.body

        // Validasi Input (Disederhanakan agar lebih aman)
        if (!name || !serviceType || weight == null || !distanceType) {
            return res.status(400).json({
                message: "Something's wrong, please check again"
            })
        }

        if (weight <= 0) {
            return res.status(400).json({
                message: 'woilah, kok ada barang tapi nda ada beratnya?'
            })
        }

        const serviceMap = { Regular, Express, SameDay }
        const SelectedService = serviceMap[serviceType]

        if (!SelectedService) {
            return res.status(400).json({
                message: `${serviceType}, na bukan ini type yang ada`
            })
        }

        // Eksekusi
        const service = new SelectedService(name, serviceType, weight, distanceType)
        const totalPrice = service.calculateTotal()
        const finalPrice = Promo(totalPrice, promo)

        // Simpan
        simpanan.push({
            name,
            serviceType,
            weight,
            totalPrice,
            finalPrice
        })

        return res.status(201).json({
            message: `berhasil menambahkan data`,
            simpanan
        })

    } catch (error) {
        return res.status(500).json({
            message: 'something is wrong',
            error: error.message
        })
    }
}

export default Service