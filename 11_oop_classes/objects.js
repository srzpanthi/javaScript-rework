// new Keyword in JavaScript
// The new keyword is used to create a new instance of an object using a constructor function or a class.
// What happens when the new keyword is used?
// 1. Object Creation: A new empty object {} is created.
// 2. Prototype Linking: The newly created object is linked to the constructor function's prototype.
// 3. Constructor Execution: The constructor function is called with the provided arguments, and the this keyword refers to the newly created object.
// 4. Object Return: The newly created object is automatically returned unless the constructor explicitly returns another object.



function User(username, age) {
  this.username = username;
  this.age = age;
}

const userOne = new User("Saroj", 26);
const userTwo = new User("Ali", 24);

console.log(userOne);

