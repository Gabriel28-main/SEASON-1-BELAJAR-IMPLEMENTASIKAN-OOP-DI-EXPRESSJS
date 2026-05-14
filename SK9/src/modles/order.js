class Pelanggan {
    constructor(type, payment, items) {
        this.type = type
        this.payment = payment
        this.items = items
    }

    calculateTotalProduk() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0)
    }
}

export class Regular extends Pelanggan {
    constructor(type, payment, items) {
        super(type, payment, items)
    }

    calculateTotalProduk() {
        const basePrice = super.calculateTotalProduk()
        return basePrice
    }

    calculateCustomerDiscount() {
        const basePrice = super.calculateTotalProduk()
        return basePrice
    }
}


export class Member extends Pelanggan {
    constructor(type, payment, items) {
        super(type, payment, items)
    }

    calculateTotalProduk() {
        const basePrice = super.calculateTotalProduk()
        return basePrice
    }

    calculateCustomerDiscount() {
        const basePrice = super.calculateTotalProduk()
        const discount = basePrice * 0.1
        const totalPrice = basePrice - discount
    }
}

export class VIP extends Pelanggan {
    constructor(type, payment, items) {
        super(type, payment, items)
    }

    calculateTotalProduk() {
        const basePrice = super.calculateTotalProduk()
        return basePrice
    }

    calculateCustomerDiscount() {
        const basePrice = super.calculateTotalProduk()
        const discount = basePrice * 0.2
        const totalPrice = (basePrice - discount) - 10000

        return totalPrice
    }
}