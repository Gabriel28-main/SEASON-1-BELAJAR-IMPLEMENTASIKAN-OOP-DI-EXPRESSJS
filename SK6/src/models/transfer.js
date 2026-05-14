class Account {
    constructor(name, accountType, amount, transferType) {
        this.name = name;
        this.accountType = accountType;
        this.amount = amount;
        this.transferType = transferType;
        
        // Asumsi: fee internasional adalah nominal (misal 5000) atau persentase?
        // Jika 0.5 adalah 50%, gunakan (this.amount * 0.5)
        this.transferInternationalFee = 5000; 
    }

    CalculateFinalAmount() {
        return this.amount;
    }
}

export class Basic extends Account {
    constructor(name, accountType, amount, transferType) {
        super(name, accountType, amount, transferType);
    }

    CalculateFinalAmount() {
        const adminFee = 2500;
        // Basic selalu kena biaya admin, dan biasanya tidak mendukung internasional atau kena biaya flat
        let final = this.amount - adminFee;
        
        if (this.transferType === 'International') {
            final -= this.transferInternationalFee;
        }
        
        return final;
    }
}

export class Premium extends Account {
    constructor(name, accountType, amount, transferType) {
        super(name, accountType, amount, transferType);
    }

    CalculateFinalAmount() {
        const adminFee = 1000;
        let final = this.amount - adminFee;

        if (this.transferType === 'Internasional') {
            final -= this.transferInternationalFee;
        }
        
        return final;
    }
}

export class Gold extends Account {
    constructor(name, accountType, amount, transferType) {
        super(name, accountType, amount, transferType);
    }

    CalculateFinalAmount() {
        // Gold mungkin gratis biaya admin (0)
        let final = this.amount;

        if (this.transferType === 'Internasional') {
            final -= this.transferInternationalFee;
        }
        
        return final;
    }
}   