import { simpanan } from "../config/simpanan.js";

export const showStats = (req, res) => {
    try {
        // 1. Ambil semua nilai finalPrice ke dalam satu array angka
        const prices = simpanan.map(item => item.finalPrice);

        // 2. Cek jika array kosong untuk menghindari error Math
        if (prices.length === 0) {
            return res.status(404).json({ message: "Data simpanan kosong" });
        }

        // 3. Hitung Max, Min, dan Average
        const maximum = Math.max(...prices);
        const minimum = Math.min(...prices);

        const average = prices.reduce((acc, curr) => acc + curr, 0) / prices.length;

        const Stats = {
            maximum,
            minimum,
            rataRata: average.toFixed(2) // Membatasi angka di belakang koma
        };

        return res.status(200).json({
            message: `berikut adalah status`,
            Stats
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}


//kode ini di perbaiki oleh gemini dengan link https://gemini.google.com/share/7d33afad8ea1