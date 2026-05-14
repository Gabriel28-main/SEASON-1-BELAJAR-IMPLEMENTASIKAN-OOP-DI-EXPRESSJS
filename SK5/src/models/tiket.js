 class Ticket {
    constructor(name, type, quantity) {
        this.name = name
        this.type = type
        this.quantity = quantity
    }

    calculateTotal() {
        return 0
    }
}

export class Regular extends Ticket {
    calculateTotal() {
        return this.quantity * 50000
    }
}

export class Premium extends Ticket {
    calculateTotal() {
        return this.quantity * 75000
    }
}

export class VIP extends Ticket {
    calculateTotal() {
        const totalPrice = this.quantity * 100000
        return totalPrice - (totalPrice * 0.1)
    }
}