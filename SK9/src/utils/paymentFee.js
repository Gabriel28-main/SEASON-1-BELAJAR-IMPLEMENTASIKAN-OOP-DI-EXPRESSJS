export function paymentFee(paymentMethod, totalProduk) {
    const payment = paymentMethod
    switch (payment) {
        case "Cash":
            return totalProduk
            break
        case "E-Wallet":
            const fee = totalProduk * 0.1
            return totalProduk + fee
            break
        case "Transfer":
            return totalProduk + 2500
    }
}


export function howMuchIsThePaymentFee(paymentMethod, totalProduk) {
    const payment = paymentMethod
    switch (payment) {
        case "Cash":
            return 0
            break
        case "E-Wallet":
            const fee = totalProduk * 0.1
            return fee
            break
        case "Transfer":
            return 2500
    }
}
