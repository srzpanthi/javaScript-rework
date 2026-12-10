class User{
    constructor(name, email, password){
        this.name=name;
        this.email=email;
        this.password=password;
    }

    encryptPassword(){
        return `${this.password}abcdef`
    }

    changeUserName(){
        return`${this.name.toUpperCase()}`
    }
}


const data= new User("saroj", "srz@fb.com", "1234")

console.log(data.encryptPassword())
console.log(data.changeUserName())



// // behind the scene

function User(name, email, password){
    this.name=name;
    this.email=email;
    this.password=password
}

User.prototype.changeUserPassword= function(){
    return `${this.password}abcd`
}

User.prototype.changeUserName= function(){
    return `${this.name.toUpperCase()}`
}

const data2= new User("santosh", "santosh@fb.com", "12343")
console.log(data2.changeUserPassword())
console.log(data2.changeUserName())

