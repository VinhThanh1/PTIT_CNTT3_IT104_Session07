"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    constructor(name) {
        this.name = name;
    }
    printName() {
        console.log(`Ten dong vat: ${this.name}`);
    }
}
class Cat extends Animal {
    makeNoise() {
        console.log("meo meo");
    }
}
class Dog extends Animal {
    makeNoise() {
        console.log("gau gau");
    }
}
let myCat = new Cat("Meo Mun");
myCat.makeNoise();
myCat.printName();
let myDog = new Dog("Cau Vang");
myDog.makeNoise();
myCat.printName();
//# sourceMappingURL=index3.js.map