class Tiket {
    //Menginisialisasi Nilai This-thisan
    constructor(name, ticketType, quantity, paymentMethod) {
        this.name = name
        this.ticketType = ticketType
        this.quantity = quantity
        this.paymentMethod = paymentMethod
    }

    CalculateTotal() {
        return 0
    }
}

//Membuat Class Turunan "Regular" dari class "Tiket"
export class Regular extends Tiket {
    constructor(name, ticketType, quantity, paymentMethod) {
        super(name, ticketType, quantity, paymentMethod)
    }

    CalculateTotal() {
        let totalPrice = this.quantity * 50000
        return totalPrice
    }
}

//Membuat Class Turunan "VIP" dari class "Tiket"
export class VIP extends Tiket {
    constructor(name, ticketType, quantity, paymentMethod) {
        super(name, ticketType, quantity, paymentMethod)
    }

    CalculateTotal(){
        let totalPrice = this.quantity * 100000
        let diskon = totalPrice * 0.05
        let finalPrice = totalPrice - diskon

        return finalPrice
    }
}

//Membuat Class Turunan "VVIP" dari class "Tiket"
export class VVIP extends Tiket {
    constructor(name, ticketType, quantity, paymentMethod) {
        super(name, ticketType, quantity, paymentMethod)
    }

    CalculateTotal(){
        let totalPrice = this.quantity * 200000
        let diskon = totalPrice * 0.1
        let finalPrice = totalPrice - diskon - 20000
        
        return finalPrice
    }
}