class Car{
    // constructor is a special function for classes
    constructor(make, model, year){
    this.make = make;
    this.model = model;
    this.year = year;
    }
    // method
    getDescription(){
        return `This car is a  ${this.make} ${this.model} ${this.year}`;
    }
    start() {
        return "The car has started.";
    }

    stop() {
        return "The car has stopped.";
    }
}
function showCar(make, model, year){
    let car = new Car (make, model, year);
    document.getElementById("output").innerText = car.getDescription();
    document.getElementById("output1").innerText = car.start();
    document.getElementById("output2").innerText = car.stop(); 
    let image = document.getElementById("carImage");
    image.style.display = "block";
}

class Character{
    // constructor is a special function for classes
    constructor(name, hair, year){
    this.name = name;
    this.hair = hair;
    this.year = year;
    }
    // method
    greet(){
        return `This is  ${this.name} ${this.hair} ${this.year} from Final Fantasy X`;
    }
    wave() {
        return "*Tidus waves*";
    }

    talk() {
        return "Hi, my name is Tidus and I am the main character in FFX.";
    }
}
function showCharacter(name, hair, year){
    let character = new Character (name, hair, year);
    document.getElementById("output3").innerText = character.greet();
    document.getElementById("output4").innerText = character.wave();
    document.getElementById("output5").innerText = character.talk(); 
    let image = document.getElementById("tidus");
    image.style.display = "block";
}
