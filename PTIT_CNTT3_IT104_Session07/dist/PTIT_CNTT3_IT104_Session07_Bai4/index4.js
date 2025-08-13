"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    constructor(name) {
        this.name = name;
    }
    displayInfo() {
        console.log(`Ten: ${this.name}`);
    }
}
class Student extends Person {
    constructor(name, id) {
        super(name);
        this.id = id;
    }
    displayInfo() {
        console.log(`Ma sinh vien: ${this.id}, Ten: ${this.name}`);
    }
}
class Teacher extends Person {
    constructor(name, subject) {
        super(name);
        this.subject = subject;
    }
    displayInfo() {
        console.log(`Ten giao vien: ${this.name}, Mon hoc: ${this.subject}`);
    }
}
const people = [
    new Student("Nguyễn Văn A", "SV001"),
    new Teacher("Trần Thị B", "Toán học")
];
for (const person of people) {
    person.displayInfo();
}
//# sourceMappingURL=index4.js.map