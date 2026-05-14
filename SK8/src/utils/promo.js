export const Promo = (totalPrice, promoCode) => {

    const promoCode1 = 'HEMAT10'
    const promoCode2 = 'POTONG15K'

    if (!promoCode) {
        return totalPrice
    }
    if (promoCode === promoCode1) {
        const potongan = totalPrice * 0.1

        const finalPrice = totalPrice - potongan

        return finalPrice
    } else if (promoCode === promoCode2) {
        const potongan = 15000

        const finalPrice = totalPrice - potongan

        return finalPrice
    }
}