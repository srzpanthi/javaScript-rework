function setUsername(username){
    // complex db call
    this.username=username
}

function createUser(username, email, password){
    setUsername.call(this, username)
    this.email=email;
    this.password=password
}

const user= new createUser("saroj", "srz@fb.com", "123")

console.log(user)