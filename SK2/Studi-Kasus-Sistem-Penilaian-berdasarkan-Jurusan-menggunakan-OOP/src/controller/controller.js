

class student{
    constructor(name, major, scores){
        this.name = name
        this.major = major
        this.score = scores
    }

    calculateScores(){
        return this.score
    }
}


export class RPL extends student {
    constructor(name, major, scores){
        super(name, major, scores)
    }
    
    calculateScores(){
        const TotalScore = (this.score.tugas * 0.3) + (this.score.ujian * 0.5) + (this.score.project * 0.2 )

        return TotalScore
    }
}

export class TKJ extends student {
    constructor(name, major, scores){
        super(name, major, scores)
    }
    
    calculateScores(){
        const TotalScore = (this.score.tugas * 0.25) + (this.score.ujian * 0.45) + (this.score.project * 0.3 )

        return TotalScore
    }
}

export class DKV extends student {
    constructor(name, major, scores){
        super(name, major, scores)
    }
    
    calculateScores(){
        const TotalScore = (this.score.tugas * 0.2) + (this.score.ujian * 0.4) + (this.score.project * 0.4 )

        return TotalScore
    }
}