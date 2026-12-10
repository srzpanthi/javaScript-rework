// inheritance

const User= {
    username:"Tea",
    email:"google.com"
}


const Teacher={
    makeVideo:true
}


const TeachingSupport={
    isAvailable: false
}


const TASupport={
    assignment:"Javascript",
    fullTime: true

}


// Teacher.__proto__= User

//modern syntax

Object.setPrototypeOf(TeachingSupport, Teacher)



let anotherUser= "Saroj     "

String.prototype.trueLength= function(){
    console.log(`The length is ${this.trim().length}`)
}

anotherUser.trueLength()