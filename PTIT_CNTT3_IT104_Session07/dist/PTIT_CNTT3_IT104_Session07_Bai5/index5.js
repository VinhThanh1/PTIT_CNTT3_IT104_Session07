"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login(password) {
        if (this.password == password) {
            this.isLogin = true;
            console.log("Dang nhap thanh cong");
        }
        else {
            console.log("Sai mat khau");
        }
    }
    logout() {
        if (this.isLogin) {
            console.log("Dang xuat thanh cong");
            this.isLogin = false;
        }
    }
}
class userAcc extends Account {
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
        this.status = status;
    }
    login(password) {
        if (this.status === "banned") {
            console.log("Tai khoan da bi khoa");
            return;
        }
        super.login(password);
    }
}
const user1 = new userAcc("U001", "thanhvinh", "123456", "user", "active");
user1.login("123456");
user1.logout();
//# sourceMappingURL=index5.js.map