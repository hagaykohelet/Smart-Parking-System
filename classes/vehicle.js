export default class Vehicle{
    #isInside
    constructor(plateNumber){
        this.plateNumber = plateNumber
        this.#isInside = false
    }
    enter(){
        if(this.#isInside === true){
            throw new Error ("vehicle already inside")
        }
        this.#isInside = true
    }
    exit(){
        if(this.#isInside === false){
            throw new Error ("vehicle not inside")
        }
        this.#isInside = false
    }
    isInside(){
        return this.#isInside
    }
    calculateHourlyRate(){
        return 10
    }
    calculateCost(hours){
        if(hours < 1){
            throw new Error("the number must be a positive")
        }
        return hours * this.calculateHourlyRate()
    }
}