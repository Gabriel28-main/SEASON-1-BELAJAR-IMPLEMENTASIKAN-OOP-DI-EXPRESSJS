export class Customer {
    constructor(name, type, items) {
        this.name = name
        this.type = type
        this.items = items
    }

    // hitung total dari items
    getTotalPrice() {
        let totalPrice = 0

        for (let i = 0; i < this.items.length; i++) {
            totalPrice += this.items[i].price
        }

        return totalPrice
    }

    calculateTotal() {
        return this.getTotalPrice()
    }
}

    export class Regular extends Customer {
    calculateTotal() {
        return this.getTotalPrice()
    }
}

export class Member extends Customer {
    calculateTotal() {
        const totalPrice = this.getTotalPrice()
        const discount = totalPrice * 0.1

        return totalPrice - discount
    }
}

export class VIP extends Customer {
    calculateTotal() {
        const totalPrice = this.getTotalPrice()
        const discount = totalPrice * 0.2

        return (totalPrice - discount) - 10000
    }
}