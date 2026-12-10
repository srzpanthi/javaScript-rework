// const user={
//     username:"saroj",
//     email:"srzpanthi@gmail.com",
//     country:"australia",
//     getUserDetails:function(){
//         console.log(`Username: ${this.username}`)
//     }
// }


// console.log(user.getUserDetails())


function User(userName, loginCount, isLoggedIn){
    this.userName=userName;
    this.loginCount=loginCount;
    this.isLoggedIn=isLoggedIn;
    return this

}

const userOne= new User("saroj", 200, true)
const userTwo=new User("Srz", 100, false)
console.log(userOne)


