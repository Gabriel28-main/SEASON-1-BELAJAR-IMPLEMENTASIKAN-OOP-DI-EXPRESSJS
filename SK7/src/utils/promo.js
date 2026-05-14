export const Promo = (totalPrice, promoCode) => {

    const promoCode1 = 'DISKON10'
    const promoCode2 = 'POTONG5K'


    if (promoCode === promoCode1) {
        const potongan = totalPrice * 0.1

        const finalPrice = totalPrice - potongan

        return finalPrice
    } else if (promoCode === promoCode2) {
        const potongan = 20000

        const finalPrice = totalPrice - potongan

        return finalPrice
    }
}