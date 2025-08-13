class Account {
    public id: number;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = isLogin;
        this.role = role;
    }

    login(): void { }

    logout(): void {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        } else {
            console.log("Không làm gì cả");
        }
    }
}

class userAcc extends Account {
    status: string;

    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string, status: string) {
        super(id, userName, password, isLogin, role);
        this.status = status;
    }

    login(): void {
        if (this.status === "active") {
            console.log("Đăng nhập thành công");
            this.isLogin = true;
        } else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        } else {
            console.log("Trạng thái không hợp lệ");
        }
    }
}

let userAccount: userAcc[] = [
    new userAcc(1, "bangtrongtu", "123456789", false, "học sinh", "active")
];

class adminAcc extends Account {
    constructor(id: number, userName: string, password: string, isLogin: boolean, role: string) {
        super(id, userName, password, isLogin, role);
    }

    banUser(id: number) {
        let a = userAccount.find((acc) => acc.id === id);
        if (a) {
            a.status = "banned";
            console.log(`User ${a.userName} đã bị khóa`);
        } else {
            console.log("Không tìm thấy người dùng");
        }
    }
}

let ad1 = new adminAcc(2, "admin01", "admin123", false, "admin");
ad1.banUser(1);

console.log("=======");
for (let i = 0; i < userAccount.length; i++) {
    console.log(userAccount[i]);
}
