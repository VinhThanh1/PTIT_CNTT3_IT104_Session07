class Vehicle {
    protected name:string;
    protected speed:number;
    protected id:string;

    constructor(name:string, speed:number, id:string){
        this.name = name;
        this.speed = speed;
        this.id = id;
    }

    public speedUp(amount:number): void {
        this.speed += amount;
        console.log(`${this.name} tang toc them ${amount} km/h`);
    }

    public slowDown(amount:number): void {
        this.speed -= amount;
        if (this.speed < 0) this.speed = 0;
        console.log(`${this.name} giam toc them them ${amount} km/h`);
    }

    public showSpeed(): void {
        console.log(`Toc do hien tai cua ${this.name} la : ${this.speed} km/h`);
    }
}

class Bicycle extends Vehicle {
    private gear:number;

    constructor(name:string, speed:number, id:string, gear:number){
        super(name, speed, id);
        this.gear = gear;
    }
    public showInfo(): void {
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