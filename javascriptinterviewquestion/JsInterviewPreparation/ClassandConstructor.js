// In JavaScript, classes are a way to create objects and implement inheritance more easily, following a more structured and object-oriented programming (OOP) style.
//  A class is essentially a blueprint for creating objects with specific properties and methods.

// JavaScript's class syntax was introduced in ES6 (ECMAScript 2015) and is syntactic sugar
// over the existing prototypal inheritance.
// Internally, JavaScript classes still use prototypes for inheritance.

// class person {
//   constructor(name, age) {
//     //It has a constructor method for initializing new objects.

//     this.name = name;
//     this.age = age;
//   }
//   greet() {
//     console.log(
//       `Hello, my name is ${this.name} and I am ${this.age} years old.`
//     );
//   }
// }
// const val = new person("ji", 21);
// console.log(val);
// val.greet();

// A constructor is a special method inside a class that is used to initialize the object
//  when it's created. It’s automatically called when a new instance of the class is instantiated
//  using the new keyword. You can pass arguments to the constructor to set up the initial state of
//  the object.

// In classes, the constructor is defined using the constructor keyword.
// It can take parameters to assign initial values to object properties.

// key points
// Class Syntax: Classes are defined using the class keyword, and methods are defined directly within the
// class body.
// Constructor:
// A special method called when a new instance of the class is created.
// Used to initialize object properties.
// Only one constructor is allowed per class (if you define more than one, an error will be thrown).
// Inheritance: You can create a subclass (child class) that inherits properties and methods from a parent class using the extends keyword.
// super(): In a subclass, you need to call super() inside the constructor to call the parent class’s constructor.

class Animal {
  constructor(name) {
    this.name = name;
  }
  makesound() {
    console.log(this.name, "make sound");
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super();
    this.name = name;
    this.breed = breed;
  }
  bark() {
    console.log(`${this.name}, the ${this.breed}, barks.`);
  }
}
const myDog = new Dog("buddy", "golden");
myDog.makesound();
myDog.bark();

// Classes provide a blueprint for creating objects and organizing code.
// Constructors initialize the properties of a class when a new object is created.
// Inheritance in classes allows you to extend functionality and reuse code across multiple classes

//New keyword
// The new keyword is essential for class instantiation because it creates a new object,
//  sets the prototype chain, and ensures this is bound to the new object.
// Without new, JavaScript doesn't know how to correctly set up the instance, so it throws a TypeError to enforce proper usage.

// Why calling without new causes an error:
// When you try to invoke a class constructor without using the new keyword,
// JavaScript throws a TypeError because classes are designed to work with new.
// Without new, the this inside the class will not refer to a new object,
// and the internal object creation process won't occur.

//convert class to func

// class person {
//   constructor(name, age) {
//     //It has a constructor method for initializing new objects.

//     this.name = name;
//     this.age = age;
//   }
//   greet() {
//     console.log(
//       `Hello, my name is ${this.name} and I am ${this.age} years old.`
//     );
//   }
// }
// const val = new person("ji", 21);
// console.log(val);
// val.greet();

// function persons(name, age) {
//   this.name = name;
//   this.age = age;
// }
// persons.prototype.greet = function () {
//   console.log(this.name, this.age);
// };

// const val = new persons("hi", 12);

// val.greet();

//static keyword
// we get whole object creation logic encapsulated inside this
//factory func

// class person {
//   constructor(name, age) {
//     //It has a constructor method for initializing new objects.

//     this.name = name;
//     this.age = age;
//   }
//   static greet() {
//     new person('hi',23)
//   }
// }
// const val = person.greet()

//intv que
//d/w class and obj in js
//class is a blueprint creates a structure and behaviour of obj
//Object is a instance of a class that posses property and method defined by class

//inheritance
// inherit in js classes achieved using  extends keyword
//it allow sub classes to inherit properties and methods from super class

// What are Getters and Setters in JS?
// Explanation:
// Getters and setters are methods used to control access to the properties of a class.
// They allow for more controlled modification and retrieval of property values, such as
// incrementing likes
//  in a video or ensuring certain conditions are met before setting a property value.

// export class Person{
//   private name:string;
//   public age:number;
//   protected readonly birthYear:number

//   constructor(name:String,age:number){
//     this.name=name;
//     this.age=age;
//     this.birthYear=new Date().getFullYear()-age;
//   }

//   greet(){
//     console.log(`Hello ${this.name}`)
//   }
// }
// const person = new Person('varun',26)
// person.greet();
