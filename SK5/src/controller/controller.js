import { db } from "../config/db.js";
import { Regular, Premium, VIP } from "../models/tiket.js";
import { voucherDiscount } from "../services/voucher.js";

export const InputBooking = async (req, res) => {
    try {
        const { name, seatType, quantity, voucher } = req.body;

        // 1. Validasi basic
        if (!name || !seatType || !quantity) {
            return res.status(400).json({
                message: "something is missing, check again",
            });
        }

        // 2. Validasi seatType
        const validSeatTypes = ["Regular", "Premium", "VIP"];
        if (!validSeatTypes.includes(seatType)) {
            return res.status(400).json({
                message: "seat type tidak valid",
            });
        }

        // 3. Validasi quantity
        if (quantity <= 0) {
            return res.status(400).json({
                message: "quantity harus lebih dari 0",
            });
        }

        // 4. Validasi voucher (optional)
        const validVouchers = ["HEMAT10", "POTONG20K"];
        if (voucher && !validVouchers.includes(voucher)) {
            return res.status(400).json({
                message: "Voucher Code is Invalid",
            });
        }

        // 5. Create object (OOP)
        let seat;

        if (seatType === "Regular") {
            seat = new Regular(name, seatType, quantity);
        } else if (seatType === "Premium") {
            seat = new Premium(name, seatType, quantity);
        } else if (seatType === "VIP") {
            seat = new VIP(name, seatType, quantity);
        }

        // 6. Hitung harga
        const totalPrice = seat.calculateTotal;
        const finalPrice = voucher
            ? voucherDiscount(totalPrice, voucher)
            : totalPrice;

        // 7. Simpan data
        db.push({
            name,
            seatType,
            quantity,
            totalPrice,
            finalPrice,
        });

        return res.status(201).json({
            status: "success",
            message: "berhasil membeli Tiket",
            data: db,
        });
    } catch (error) {
        return res.status(500).json({
            message: "internal server error",
            error: error.message,
        });
    }
};