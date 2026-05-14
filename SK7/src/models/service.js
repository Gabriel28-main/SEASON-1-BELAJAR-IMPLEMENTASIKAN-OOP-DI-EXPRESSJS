class Service {
    constructor(name, serviceType, weight, distanceType) {
        this.name = name
        this.serviceType = serviceType
        this.weight = weight
        this.distanceType = distanceType
        this.interCityFee = 5000
    }

    calculateTotal() {
        return 0
    }
}

export class Regular extends Service {
    constructor(name, weight, distanceType, serviceType) {
        super(name, weight, distanceType, serviceType)
    }

    calculateTotal() {
        let basePrice = this.weight * 10000
        if (this.distanceType === 'Intercity') {
            return basePrice += this.interCityFee
        }
        return basePrice
    }
}

export class Express extends Service {
    constructor(name, weight, distanceType, serviceType) {
        super(name, weight, distanceType, serviceType)
    }

    calculateTotal() {
        let basePrice = this.weight * 15000
        if (this.distanceType === 'Intercity') {
            return basePrice += this.interCityFee
        }
        return basePrice
    }
}

export class SameDay extends Service {
    constructor(name, weight, distanceType, serviceType) {
        super(name, weight, distanceType, serviceType)
    }

    calculateTotal() {
        let basePrice = this.weight * 20000
        if (this.distanceType === 'Intercity') {
            const totalPrice = basePrice + this.interCityFee
            const diskon = totalPrice * 0.1

            return finalPrice = totalPrice - diskon
        }
        const diskon = totalPrice * 0.1

        return finalPrice = totalPrice - diskon
    }
}