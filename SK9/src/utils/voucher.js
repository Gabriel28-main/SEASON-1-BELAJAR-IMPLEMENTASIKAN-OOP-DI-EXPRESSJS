export default function Voucher(totalPrice, voucher) {
    const promoCode1 = 'DISKON10'
    const promoCode2 = 'POTONG20K'


    if (!voucher) {
        return finalPrice = totalPrice
    }

    if (voucher === promoCode1) {
        const potongan = totalPrice * 0.1

        const finalPrice = totalPrice - potongan

        return finalPrice
    } else if (voucher === promoCode2) {
        const potongan = 15000

        const finalPrice = totalPrice - potongan

        return finalPrice
    }
}