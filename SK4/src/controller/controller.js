class Employee {
    constructor(name, type, salary) {
        this.name = name
        this.type = type
        this.salary = salary
    }

    calculateSalary() {
        return this.salary
    }
}

export class FullTime extends Employee {
    calculateSalary() {
        const bonus = this.salary * 0.2
        const finalSalary = this.salary + bonus

        return finalSalary
    }
}

export class PartTime extends Employee {
    constructor(name, type, hourlyRate, totalHours){
        super(name, type)
        this.hourlyRate = hourlyRate
        this.totalHours = totalHours
    }

    calculateSalary(){
        const finalSalary = this.hourlyRate * this.totalHours

        return finalSalary
    }
}

export class Contract extends Employee {
    calculateSalary(){
        const tax = this.salary * 0.1
        const finalSalary = this.salary - tax

        return finalSalary
    }
}