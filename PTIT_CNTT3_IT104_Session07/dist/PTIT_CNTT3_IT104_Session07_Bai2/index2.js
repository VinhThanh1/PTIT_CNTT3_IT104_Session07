"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    constructor(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(`${this.name} tang toc them ${amount} km/h`);
    }
    slowDown(amount) {
        this.speed -= amount;
        if (this.speed < 0)
            this.speed = 0;
        console.log(`${this.name} giam toc them them ${amount} km/h`);
    }
    showSpeed() {
        console.log(`Toc do hien tai cua ${this.name} la : ${this.speed} km/h`);
    }
}
class Bicycle extends Vehicle {
    constructor(name, speed, id, gear) {
        super(name, speed, id);
        this.gear = gear;
    }
    showInfo() {
        console.log(`Tên phương tiện: ${this.name}`);
        console.log(`Mã định danh: ${this.id}`);
        console.log(`Tốc độ hiện tại: ${this.speed} km/h`);
        console.log(`Số bánh răng: ${this.gear}`);
    }
}
const myBike = new Bicycle("Xe đạp địa hình", 10, "A001", 21);
myBike.speedUp(5);
myBike.showSpeed();
myBike.showInfo();
//# sourceMappingURL=index2.js.map