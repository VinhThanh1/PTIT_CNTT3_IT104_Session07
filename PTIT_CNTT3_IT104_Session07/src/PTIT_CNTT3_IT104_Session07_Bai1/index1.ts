class Employee {
    public name:string;
    protected company:string;
    private phone:string;

    constructor(name:string, company:string, phone:string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    public printInfo(): void {
        console.log(`Ten nhan vien: ${this.name}`);
        console.log(`Ten cong ty: ${this.company}`);
        console.log(`So dien thoai: ${this.phone}`);
    }
}

class Manager extends Employee {
    public teamSize: number;
      constructor(name:string, company:string, phone:string, teamSize: number) {
        super(name, company, phone);
        this.teamSize = teamSize;
    }

    printInfo(): void {
        super.printInfo();
        console.log(`So luong nhan vien: ${this.teamSize}`);
        
    }
}

const emp = new Employee("Nguyễn Văn A", "ABC Corp", "0901234567");
emp.printInfo();