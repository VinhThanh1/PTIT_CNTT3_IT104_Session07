class Account {
    public id:string;
    public userName:string;
    private password:string;
    public isLogin:boolean;
    public role:string;

    constructor(id:string, userName:string, password:string, role:string) {
        this.id = id;
        this.userName = userName;
        this.password = password
        this.isLogin = false;
        this.role = role;
    }

    public login(password:string): void {
        if(this.password == password) {
            this.isLogin = true;
            console.log("Dang nhap thanh cong");
        } else {
            console.log("Sai mat khau");
            
        }
    }

    public logout(): void {
        if(this.isLogin) {
            console.log("Dang xuat thanh cong");
            this.isLogin = false;
        }
    }
}

class userAcc extends Account {
    public status: string;
    constructor(id:string, userName:string, password:string, role:string, status:string) {
        super(id, userName, password, role);
        this.status = status;
    }

    public login(password: string): void {
        if(this.status === "banned") {
            console.log("Tai khoan da bi khoa");
            return;
        }
        super.login(password);
    }
    
}

const user1 = new userAcc("U001", "thanhvinh", "123456", "user", "active");
user1.login("123456"); 
user1.logout();       