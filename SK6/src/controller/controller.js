import { db } from "../config/db.js"
import { Basic, Premium, Gold } from "../models/transfer.js"

export const Transfer = (req, res) => {
    try {
        const { name, accountType, amount, transferType } = req.body

        // 1. Validasi Input Kosong
        if (!name || !accountType || !amount || !transferType) {
            return res.status(400).json({ message: "Semua field harus diisi" })
        }

        // 2. Validasi Angka
        if (amount <= 0) {
            return res.status(400).json({ message: "edd, napana ndak ada mu transfer" })
        }

        // 3. Validasi Transfer Type (Typo 'value' diperbaiki)
        if (transferType !== "Domestic" && transferType !== "International") {
            return res.status(400).json({
                message: `${transferType} is not Real Transfer Type`
            })
        }

        // 4. Mapping Strategy'
        const AccountMap = { Basic, Premium, Gold };
        const SelectedAccountClass = AccountMap[accountType];

        // Validasi jika accountType tidak ada di Map
        if (!SelectedAccountClass) {
            return res.status(400).json({ 
                message: `${accountType} is not Real AccountType` 
            })
        }

        // 5. Eksekusi Logika Class
        const account = new SelectedAccountClass(name, accountType, amount, transferType)
        const finalAmount = account.CalculateFinalAmount()

        // 6. Simpan ke DB (Dibuat menjadi satu object)
        db.push({
            name,
            accountType,
            amount,
            transferType,
            finalAmount,
            createdAt: new Date()
        })

        return res.status(201).json({
            name,
            accountType,
            amount,
            finalAmount
        })

    } catch (error) {
        console.error(error); // Penting untuk debugging
        return res.status(500).json({ message: "Internal Server Error" })
    }
}