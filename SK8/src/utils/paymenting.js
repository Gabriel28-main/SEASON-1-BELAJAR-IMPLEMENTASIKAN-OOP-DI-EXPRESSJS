export const paymenting = (totalPrice, paymentMethod) => {
    if (paymentMethod === 'Cash') {
        return totalPrice
    } else if (paymentMethod === 'E-Wallet') {
        const something = totalPrice * 0.05
        const finalPrice = totalPrice + something
        return finalPrice
    } else if (paymentMethod === 'Transfer') {
        const finalPrice = totalPrice + 2500
        return finalPrice
    }
}