abstract class Person {
    public name:string;
    constructor(name:string) {
        this.name = name;
    }

    public displayInfo(): void {
        console.log(`Ten: ${this.name}`);
        
    }
}

class Student extends Person {
    public id:string;
    constructor(name:string, id:string) {
        super(name);
        this.id = id;
    }

    public displayInfo(): void {
        console.log(`Ma sinh vien: ${this.id}, Ten: ${this.name}`);
    }
}

class Teacher extends Person {
    public subject:string;
    constructor(name:string, subject:string) {
        super(name);
        this.subject = subject;
    }

    public displayInfo(): void {
        console.log(`Ten giao vien: ${this.name}, Mon hoc: ${this.subject}`);  
    }
}

const people: Person[] = [
    new Student("Nguyễn Văn A", "SV001"),
    new Teacher("Trần Thị B", "Toán học")
];

for (const person of people) {
    person.displayInfo();
}