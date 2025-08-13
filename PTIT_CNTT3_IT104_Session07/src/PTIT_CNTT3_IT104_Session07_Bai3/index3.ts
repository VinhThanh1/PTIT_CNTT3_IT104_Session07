abstract class Animal {
    public name: string;

    constructor (name:string) {
        this.name = name;
    }

    public abstract makeNoise(): void;
    public printName(): void {
        console.log(`Ten dong vat: ${this.name}`); 
    }
}

class Cat extends Animal {
    public makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    public makeNoise(): void {
        console.log("gau gau");
    }
}

let myCat = new Cat("Meo Mun");
myCat.makeNoise();
myCat.printName();

let myDog = new Dog("Cau Vang");
myDog.makeNoise();
myCat.printName();