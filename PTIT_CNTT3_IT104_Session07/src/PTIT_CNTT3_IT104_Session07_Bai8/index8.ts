class Account {
    public accountNumber: string;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: string, balance: number = 0) {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = "active";
    }

    public deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền nạp phải lớn hơn 0.");
            return;
        }
        this.balance += amount;
        this.history.push(`Nạp: +${amount}, Số dư: ${this.balance}`);
    }

    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0.");
            return;
        }
        if (amount > this.balance) {
            console.log("Không đủ số dư để rút.");
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount}, Số dư: ${this.balance}`);
    }

    public showHistory(): void {
        console.log(`📜 Lịch sử giao dịch của tài khoản ${this.accountNumber}:`);
        if (this.history.length === 0) {
            console.log("Không có giao dịch nào.");
            return;
        }
        this.history.forEach((item, index) => {
            console.log(`${index + 1}. ${item}`);
        });
    }
}

class CheckingAccount extends Account {
    private overdraftLimit: number;

    constructor(accountNumber: string, balance: number, overdraftLimit: number) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    public withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Số tiền rút phải lớn hơn 0.");
            return;
        }
        if (this.balance - amount < -this.overdraftLimit) {
            console.log(`Không thể rút. Giới hạn thấu chi là ${this.overdraftLimit}.`);
            return;
        }
        this.balance -= amount;
        this.history.push(`Rút: -${amount}, Số dư: ${this.balance}`);
    }
}

const checkAcc = new CheckingAccount("CA12345", 2000, 1000);

checkAcc.deposit(1500);
checkAcc.withdraw(2500); 
checkAcc.withdraw(2000);
checkAcc.showHistory();
