class Order {
    constructor(customerName, totalPrice) {
        if (typeof totalPrice !== 'number' || totalPrice < 0) {
            throw new Error('Total price harus angka positif')
        }

        this.customerName = customerName
        this.totalPrice = totalPrice
    }

    calculateTotal() {
        // default (kalau tidak dioverride)
        return this.totalPrice
    }
}

// 🍽️ Makan di tempat
export class DineIn extends Order {
    constructor(customerName, totalPrice, tableNumber) {
        super(customerName, totalPrice)
        this.tableNumber = tableNumber
    }

    calculateTotal() {
        const tax = this.totalPrice * 0.1 // pajak 10%
        return this.totalPrice + tax
    }
}

// 🥡 Bawa pulang
export class TakeAway extends Order {
    constructor(customerName, totalPrice) {
        super(customerName, totalPrice)
    }

    calculateTotal() {
        const packagingFee = 5000 // biaya bungkus flat
        return this.totalPrice + packagingFee
    }
}