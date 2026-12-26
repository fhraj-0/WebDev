# Object-Oriented Programming (OOP): The Complete Guide (General to JavaScript)

Welcome to this complete guide on **Object-Oriented Programming (OOP)**. This guide is designed to take you from absolute zero to an advanced understanding of OOP. We will start by understanding OOP as a pure concept—without tying it to any specific programming language—so that your foundation is rock solid. Once you understand how OOP works in general, we will dive deep into how **JavaScript** implements OOP, from basic objects and prototypes to modern ES6 classes, private fields, mixins, and best practices.

---

## Table of Contents

- [Part 1: Object-Oriented Programming (Language-Independent)](#part-1-object-oriented-programming-language-independent)
  - [1. What is OOP and Why Do We Need It?](#1-what-is-oop-and-why-do-we-need-it)
  - [2. Core Building Blocks: Classes and Objects](#2-core-building-blocks-classes-and-objects)
  - [3. The Four Pillars of OOP](#3-the-four-pillars-of-oop)
    - [3.1 Encapsulation](#31-encapsulation)
    - [3.2 Abstraction](#32-abstraction)
    - [3.3 Inheritance](#33-inheritance)
    - [3.4 Polymorphism](#34-polymorphism)
  - [4. Advanced OOP Concepts (Language-Independent)](#4-advanced-oop-concepts-language-independent)
    - [4.1 Coupling and Cohesion](#41-coupling-and-cohesion)
    - [4.2 Object Relationships: Association, Aggregation, and Composition](#42-object-relationships-association-aggregation-and-composition)
    - [4.3 Composition vs. Inheritance](#43-composition-vs-inheritance)
    - [4.4 Abstract Classes and Interfaces](#44-abstract-classes-and-interfaces)
    - [4.5 The SOLID Principles](#45-the-solid-principles)
- [Part 2: Object-Oriented Programming in JavaScript](#part-2-object-oriented-programming-in-javascript)
  - [5. How JavaScript Does OOP Differently](#5-how-javascript-does-oop-differently)
  - [6. JavaScript Objects: The Basics](#6-javascript-objects-the-basics)
  - [7. Understanding the `this` Keyword](#7-understanding-the-this-keyword)
  - [8. Creating Multiple Objects: Factory and Constructor Functions](#8-creating-multiple-objects-factory-and-constructor-functions)
  - [9. Prototypes and the Prototype Chain (The Heart of JS OOP)](#9-prototypes-and-the-prototype-chain-the-heart-of-js-oop)
  - [10. ES6 Classes: Modern Syntax Over Prototypes](#10-es6-classes-modern-syntax-over-prototypes)
  - [11. The Four Pillars in JavaScript](#11-the-four-pillars-in-javascript)
    - [11.1 Encapsulation in JS (Closures & Private `#` Fields)](#111-encapsulation-in-js-closures--private--fields)
    - [11.2 Abstraction in JS](#112-abstraction-in-js)
    - [11.3 Inheritance in JS (`extends` and `super`)](#113-inheritance-in-js-extends-and-super)
    - [11.4 Polymorphism in JS (Method Overriding & Duck Typing)](#114-polymorphism-in-js-method-overriding--duck-typing)
  - [12. Advanced JavaScript OOP](#12-advanced-javascript-oop)
    - [12.1 Static Properties, Methods, and Blocks](#121-static-properties-methods-and-blocks)
    - [12.2 Type Checking with `instanceof`](#122-type-checking-with-instanceof)
    - [12.3 Composition and Mixins in JavaScript](#123-composition-and-mixins-in-javascript)
    - [12.4 Extending Built-in Classes](#124-extending-built-in-classes)
    - [12.5 Property Descriptors (`Object.defineProperty`)](#125-property-descriptors-objectdefineproperty)
  - [13. Common Pitfalls and Best Practices in JS OOP](#13-common-pitfalls-and-best-practices-in-js-oop)
- [Recommended Articles for Further Reading](#recommended-articles-for-further-reading)

---

# Part 1: Object-Oriented Programming (Language-Independent)

## 1. What is OOP and Why Do We Need It?

When programmers first started writing software, they mostly used **Procedural Programming**. In procedural programming, a program is just a long list of step-by-step instructions and functions. Data (variables) and the functions that change that data live separately. This works fine for small programs, like a simple calculator or a short script. However, as software grows to thousands or millions of lines of code, procedural programming becomes very hard to manage. Any function can accidentally change any global variable, and finding bugs feels like untangling a giant bowl of spaghetti.

**Object-Oriented Programming (OOP)** was created to solve this exact problem. Instead of thinking about a program as a list of steps, OOP asks us to think about a program as a collection of real-world **objects** that interact with each other. In OOP, data and the actions that work on that data are packed together into a single unit called an **Object**. Think about a car in real life: a car has data (like its color, speed, and fuel level) and actions (like `start()`, `accelerate()`, and `brake()`). You do not keep the car's fuel level in one place and its `accelerate()` action in a completely unrelated place; they belong together.

*Simple samajh lo: Procedural programming ek lambi recipe ki tarah hai, jabki OOP real-world cheezon (objects) ko code mein banane ka tarika hai jahan har cheez ka apna data aur apne kaam ek saath hote hain.*

Because everything is organized into self-contained objects, large programs become much easier to understand, test, fix, and expand. If something breaks in the "Payment" object, you know exactly where to look without worrying that you broke the "User Profile" object.

---

## 2. Core Building Blocks: Classes and Objects

Before we go into the four pillars of OOP, we must clearly understand the two most basic terms: **Class** and **Object**. People often confuse them, so let us use a simple real-world example.

A **Class** is a blueprint, template, or design. Imagine an architect drawing the plan for a house on paper. That drawing shows where the doors, windows, and rooms will be, and it describes what the house can do (like having doors that open). However, you cannot live inside a drawing on paper. The drawing itself is not a real house; it is just the **blueprint** for making houses. In programming, a class defines what properties (data) and methods (behaviors) an object will have, without actually holding real values for a specific item yet.

An **Object** is a real thing built from that blueprint. Using the same house drawing, a builder can construct 10 different houses on a street. Each house is an **instance** (a real example) of that blueprint. House 1 might be painted red and belong to Ali, while House 2 might be painted blue and belong to Sara. Both houses follow the same blueprint (Class), but each house (Object) has its own separate data and state.

*Asaan bhasha mein: Class ek naksha (blueprint) hai, aur Object us nakshe se bana hua asli ghar (real instance) hai.*

Every object has three key characteristics:

- **State (Properties/Attributes):** The data stored inside the object, such as `color = "red"` or `speed = 60`.
- **Behavior (Methods):** The actions the object can perform, such as `drive()` or `stop()`.
- **Identity:** A unique existence in memory so that two objects with the exact same data (like two red cars) are still recognized as two separate objects.

---

## 3. The Four Pillars of OOP

Object-Oriented Programming is built on four main ideas, often called the **Four Pillars of OOP**: **Encapsulation**, **Abstraction**, **Inheritance**, and **Polymorphism**. Understanding these four ideas is the key to mastering OOP in any language.

### 3.1 Encapsulation

**Encapsulation** means wrapping data (properties) and the code that works on that data (methods) together inside one unit (a class or object), while also **hiding and protecting** the internal data from direct outside interference. Why is protection important? Imagine a `BankAccount` object that has a `balance` property. If any outside code could directly write `account.balance = -5000`, the whole banking system would break.

With encapsulation, we make `balance` **private** so outside code cannot touch it directly. Instead, we provide controlled **public methods** like `deposit(amount)` and `withdraw(amount)`. Inside `withdraw(amount)`, we can check if the user actually has enough money and if the amount is positive before changing `balance`. This keeps our data safe, valid, and consistent.

*One-liner: Encapsulation ka matlab hai data aur uske functions ko ek capsule mein band karna aur sensitive data ko bahar ki direct access se bachana.*

### 3.2 Abstraction

**Abstraction** means hiding complex internal details and showing only the simple, essential features to the user. People often mix up Encapsulation and Abstraction, so let us see the difference clearly. Encapsulation is about *protecting* data inside a box; Abstraction is about *making things simple to use* by hiding the messy machinery inside.

Think about driving a car. To drive, you only need to know how to use the steering wheel, accelerator, and brake. You do not need to understand how fuel is injected into the engine, how spark plugs fire, or how the transmission shifts gears. All that complexity is hidden from you behind a simple interface (the pedals and steering wheel). In code, when you call `emailService.sendEmail(to, message)`, you do not need to know about network sockets, SMTP servers, or encryption headers—the class abstracts all of that away.

*One-liner: Abstraction ka matlab hai complex logic ko chupa kar user ko sirf zaroori aur simple controls dikhana.*

### 3.3 Inheritance

**Inheritance** is a mechanism where a new class (called a **Child Class** or **Subclass**) automatically gets the properties and methods of an existing class (called a **Parent Class** or **Superclass**). The main goal of inheritance is **code reusability** and creating a natural hierarchy.

Suppose you are building a game with different characters: `Warrior`, `Archer`, and `Mage`. All three characters have a `name`, `health`, and a `move()` action. Instead of copying and pasting `name`, `health`, and `move()` into all three classes, you can create one parent class called `Character` that holds those common features. Then `Warrior`, `Archer`, and `Mage` can **inherit** from `Character`, and each child class only needs to add what makes it unique (like `swordAttack()` for `Warrior` or `castSpell()` for `Mage`). Inheritance represents an **"IS-A"** relationship (for example, a Warrior *is a* Character).

*One-liner: Inheritance ka matlab hai ek parent class ki properties aur methods ko child class mein reuse karna, taaki same code baar-baar na likhna pade.*

Depending on the programming language, inheritance can appear in a few common patterns:

- **Single Inheritance:** One child class inherits from one parent class (`Dog` inherits from `Animal`).
- **Multilevel Inheritance:** A chain of inheritance (`Puppy` inherits from `Dog`, and `Dog` inherits from `Animal`).
- **Hierarchical Inheritance:** Multiple child classes inherit from the same single parent (`Dog` and `Cat` both inherit from `Animal`).
- **Multiple Inheritance:** One child class inherits from more than one parent class (supported in languages like C++ and Python, though languages like Java and JavaScript avoid it directly to prevent conflicts).

### 3.4 Polymorphism

The word **Polymorphism** comes from Greek and literally means **"many forms."** In OOP, polymorphism allows the same method name or interface to behave differently depending on which object is using it.

Imagine a `Shape` parent class with a method called `draw()`. Now imagine three child classes: `Circle`, `Square`, and `Triangle`. Each of them has its own `draw()` method. When you tell a list of shapes to `draw()`, the `Circle` draws a round shape, the `Square` draws four equal sides, and the `Triangle` draws three sides. You used the exact same command—`shape.draw()`—but got different, appropriate behaviors from each object.

*One-liner: Polymorphism ka matlab hai "ek naam, alag-alag kaam"—same method call alag-alag objects par apna-apna specific behavior dikhata hai.*

Polymorphism usually comes in two main types across programming languages:

- **Compile-time Polymorphism (Method Overloading):** Having multiple methods with the same name in the same class, but with different numbers or types of parameters (common in Java/C++, not natively supported in JavaScript in the same way).
- **Runtime Polymorphism (Method Overriding):** A child class provides its own specific implementation of a method that already exists in its parent class.

---

## 4. Advanced OOP Concepts (Language-Independent)

Once you know the four pillars, the next step toward writing clean, professional software is learning how objects should be designed and connected to each other.

### 4.1 Coupling and Cohesion

**Coupling** measures how strongly one class depends on another class. If Class A reaches directly into Class B's internal variables and breaks whenever Class B changes a small detail, they have **Tight Coupling**—which is bad because one change causes a domino effect of bugs. We always aim for **Loose Coupling**, where classes interact only through clean, stable methods.

**Cohesion** measures how focused a single class is. If a `User` class handles user login, sends emails, calculates taxes, and draws charts, it has **Low Cohesion**—it is doing too many unrelated things. We always aim for **High Cohesion**, where a class has one clear job and all its methods work together toward that single purpose.

*One-liner: Achhe code ke liye Loose Coupling (classes ek dusre par kam depend karein) aur High Cohesion (ek class sirf apna ek main kaam kare) zaroori hai.*

### 4.2 Object Relationships: Association, Aggregation, and Composition

Objects rarely work alone; they connect with other objects in three main ways:

- **Association:** A general "uses-a" relationship where two independent objects know about each other. For example, a `Doctor` treats a `Patient`. Both can exist completely independently.
- **Aggregation:** A weak **"HAS-A"** relationship where one object contains another, but the contained object can still exist on its own if the container is destroyed. For example, a `Department` has `Teachers`. If the `Department` closes, the `Teachers` still exist.
- **Composition:** A strong **"HAS-A"** relationship where one object owns another, and the owned object cannot exist without the owner. For example, a `House` has `Rooms`. If you destroy the `House`, the `Rooms` are destroyed too.

*One-liner: Association mein objects independent hote hain, Aggregation mein weak ownership hoti hai, aur Composition mein strong ownership hoti hai.*

### 4.3 Composition vs. Inheritance

Beginners often overuse Inheritance for everything, creating deep, confusing chains like `LivingThing -> Animal -> Mammal -> Dog -> PetDog -> GuardDog`. If you later want a `RobotDog` that barks like a dog but does not eat or breathe, your inheritance tree breaks!

This is why experienced developers follow a famous rule: **"Favor Composition over Inheritance."** Instead of saying a class *is a* giant parent, build small, focused capability objects (like `Barker`, `Walker`, `BatteryPowered`) and combine them inside your class. This makes your code much more flexible and easier to change later.

*One-liner: Jab bhi confusion ho, toh lambi Inheritance chain banane ke bajaye chote-chote parts ko jod kar (Composition) object banana zyada flexible hota hai.*

### 4.4 Abstract Classes and Interfaces

An **Abstract Class** is a half-finished blueprint that cannot be used to create objects directly; it is only meant to be inherited by child classes. It can have some completed methods and some empty "abstract" methods that child classes *must* fill in.

An **Interface** is a pure contract. It contains no actual implementation code—only a list of method names and rules that any class implementing the interface promises to provide. For example, a `Payable` interface might say: "Any class that signs this contract must have a `pay(amount)` method." Both `CreditCard` and `UPI` can implement `Payable` in their own ways.

*One-liner: Abstract Class ek adhura blueprint hai jo sirf inherit hone ke liye hota hai, aur Interface ek strict contract hai jo batata hai ki class mein kaunse methods hone hi chahiye.*

### 4.5 The SOLID Principles

**SOLID** is a famous set of five design rules that help you write clean, maintainable object-oriented code:

- **S — Single Responsibility Principle:** A class should have only one reason to change, meaning it should do only one job.
- **O — Open/Closed Principle:** Classes should be open for extension (you can add new behavior) but closed for modification (you should not have to rewrite existing working code).
- **L — Liskov Substitution Principle:** A child class should be able to replace its parent class anywhere in the code without breaking anything.
- **I — Interface Segregation Principle:** Do not force a class to implement big interfaces full of methods it does not need; keep interfaces small and specific.
- **D — Dependency Inversion Principle:** High-level business logic should depend on abstractions (interfaces/contracts), not on low-level concrete details.

*One-liner: SOLID 5 golden rules hain jo ensure karte hain ki aapka OOP code clean, bug-free aur future mein aasani se change karne layak rahe.*

---

# Part 2: Object-Oriented Programming in JavaScript

Now that you understand OOP as a general concept, let us see how **JavaScript** works. This is where many developers get confused, because JavaScript looks like Java or C++ on the surface (especially with modern `class` syntax), but **under the hood, it works very differently**.

## 5. How JavaScript Does OOP Differently

Most traditional OOP languages (like Java, C++, or C#) are **class-based**. In those languages, a class is a strict compile-time blueprint, and you cannot create an object without first defining a class.

JavaScript, on the other hand, is a **multi-paradigm, prototype-based language**. In JavaScript, you do not even need a class to create an object—you can create an object directly out of thin air using `{}`! Furthermore, instead of copying blueprints down a class hierarchy, JavaScript objects link directly to other objects through a hidden link called a **Prototype**. Even when JavaScript introduced the `class` keyword in ES6 (2015), it did not replace prototypes; `class` in JavaScript is simply **syntactic sugar** (a cleaner, prettier syntax) built on top of prototypes.

*One-liner: JavaScript traditional class-based language nahi hai; yahan objects seedhe dusre objects (Prototypes) se link hote hain, aur ES6 `class` sirf ek clean wrapper hai.*

For an official overview, check out MDN's [Object-oriented programming overview](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object-oriented_programming).

---

## 6. JavaScript Objects: The Basics

In JavaScript, an **Object** is simply a collection of **key-value pairs**. The keys are strings (or Symbols), and the values can be anything: numbers, strings, arrays, other objects, or even functions. When a function is stored inside an object, we call it a **method**.

The simplest way to create an object in JavaScript is using an **Object Literal** (`{}`):

```javascript
const user = {
  name: "Aarav",
  age: 24,
  isLoggedIn: true,

  greet() {
    console.log(`Hello, my name is ${this.name}!`);
  }
};

console.log(user.name); // "Aarav"
user.greet();           // "Hello, my name is Aarav!"
```

You can read, add, update, or delete properties on an object at any time using dot notation (`user.city = "Delhi"`) or bracket notation (`user["city"] = "Delhi"`).

*One-liner: JavaScript mein Object key-value pairs ka ek container hai jisme data (properties) aur functions (methods) dono ek saath reh sakte hain.*

---

## 7. Understanding the `this` Keyword

In OOP, an object's methods often need to access the object's own properties. In JavaScript, the **`this`** keyword refers to the **object that is currently calling the method**. However, unlike in Java or C++, the value of `this` in JavaScript is **dynamic**—it depends on *how* a function is called, not where it was written.

Let us look at the four main rules for `this`:

1. **Inside an object method:** `this` points to the object before the dot (`user.greet()` -> `this` is `user`).
2. **In a regular standalone function:** In strict mode (and inside ES6 classes/modules), `this` is `undefined`. In non-strict browser mode, it points to the global `window` object.
3. **In an Arrow Function (`=>`):** Arrow functions **do not have their own `this`**. Instead, they borrow `this` from the surrounding outer scope where they were created.
4. **Explicit Binding (`call`, `apply`, `bind`):** You can manually force `this` to be any object you want using `func.call(obj)`, `func.apply(obj, [args])`, or `func.bind(obj)`.

```javascript
const person = {
  name: "Zoya",
  sayHi() {
    console.log(`Hi, I am ${this.name}`);
  }
};

person.sayHi(); // "Hi, I am Zoya" (this === person)

// Beware! Detaching a method loses `this`:
const detached = person.sayHi;
detached(); // TypeError in strict mode or "Hi, I am undefined"

// Fix using bind():
const boundSayHi = person.sayHi.bind(person);
boundSayHi(); // "Hi, I am Zoya"
```

*One-liner: JavaScript mein `this` is baat par depend karta hai ki function ko kaise call kiya gaya hai, na ki wo kahan likha gaya hai (Arrow functions apna `this` nahi banate, bahar se lete hain).*

---

## 8. Creating Multiple Objects: Factory and Constructor Functions

Object literals are great for a single object, but what if you need 1,000 `User` objects? Writing `{}` 1,000 times is impossible. Before ES6 classes, JavaScript developers used two patterns: **Factory Functions** and **Constructor Functions**.

A **Factory Function** is just a normal function that builds and returns a new object every time you call it:

```javascript
function createUser(name, role) {
  return {
    name,
    role,
    describe() {
      console.log(`${this.name} is a ${this.role}`);
    }
  };
}

const u1 = createUser("Kabir", "Admin");
const u2 = createUser("Meera", "Editor");
```

The downside of a simple factory function is that every object gets its own copy of the `describe` function in memory. To solve this and mimic classical OOP, JavaScript uses **Constructor Functions** with the **`new`** keyword.

By convention, Constructor Functions start with a Capital Letter. When you call a function with `new`, JavaScript automatically does four things behind the scenes:

1. Creates a brand-new empty object `{}`.
2. Links that new object's hidden `[[Prototype]]` to the constructor's `.prototype` object.
3. Calls the constructor function with `this` pointing to the new empty object.
4. Automatically returns `this` (unless the function explicitly returns another object).

```javascript
function User(name, role) {
  this.name = name;
  this.role = role;
}

// Shared method placed on prototype (only 1 copy in memory!)
User.prototype.describe = function () {
  console.log(`${this.name} is a ${this.role}`);
};

const user1 = new User("Kabir", "Admin");
user1.describe(); // "Kabir is a Admin"
```

*One-liner: `new` keyword ek naya khali object banata hai, usko constructor ke prototype se jodta hai, `this` ko set karta hai, aur object return kar deta hai.*

---

## 9. Prototypes and the Prototype Chain (The Heart of JS OOP)

Every object in JavaScript has a hidden internal property called **`[[Prototype]]`**. You can inspect it using `Object.getPrototypeOf(obj)` (or the older `__proto__` property). This `[[Prototype]]` either points to another object or to `null`.

When you try to read a property or call a method on an object (for example, `user1.describe()`), JavaScript first checks if `describe` exists directly on `user1`. If it does not find it there, JavaScript does not give up immediately—it follows the hidden `[[Prototype]]` link to `User.prototype` and looks there! If it is still not found, it checks `User.prototype`'s prototype (`Object.prototype`), and keeps climbing up until it either finds the property or reaches `null` (which is the end of the chain). This linked sequence of objects is called the **Prototype Chain**.

```javascript
const animal = {
  eats: true,
  walk() {
    console.log("Animal is walking");
  }
};

// Object.create sets `animal` as the prototype of `rabbit`
const rabbit = Object.create(animal);
rabbit.jumps = true;

console.log(rabbit.jumps); // true (found on rabbit)
console.log(rabbit.eats);  // true (found on animal via prototype chain)
rabbit.walk();             // "Animal is walking"
```

*One-liner: Agar kisi object ke paas koi property ya method nahi milta, toh JavaScript uske parent Prototype mein dhoondhta hai—isi lookup rasta ko Prototype Chain kehte hain.*

For a deep dive into prototypes, read [Prototypal inheritance on javascript.info](https://javascript.info/prototypal-inheritance) and [F.prototype on javascript.info](https://javascript.info/prototype-inheritance).

---

## 10. ES6 Classes: Modern Syntax Over Prototypes

In 2015 (ES6), JavaScript introduced the **`class`** keyword. It makes writing OOP code much cleaner, safer, and easier to read for developers coming from other languages. Remember: **under the hood, ES6 classes still use constructor functions and prototypes!**

Here is how a modern JavaScript class looks, including a `constructor`, instance methods, and **getters/setters** (which let you run logic when reading or writing a property):

```javascript
class Product {
  constructor(name, price) {
    this.name = name;
    this._price = price; // Convention for internal property
  }

  // Getter
  get price() {
    return `₹${this._price}`;
  }

  // Setter with validation
  set price(newPrice) {
    if (newPrice < 0) {
      console.log("Price cannot be negative!");
      return;
    }
    this._price = newPrice;
  }

  // Method (stored on Product.prototype)
  display() {
    console.log(`${this.name} costs ${this.price}`);
  }
}

const laptop = new Product("Laptop", 50000);
laptop.display();      // "Laptop costs ₹50000"
laptop.price = -100;   // "Price cannot be negative!"
laptop.price = 45000;
console.log(laptop.price); // "₹45000"
```

Important details about ES6 classes:

- Code inside a `class` always runs in **strict mode** automatically.
- Class declarations are **not hoisted** like regular functions—you must declare a class before using `new` on it.
- You **cannot** call a class without the `new` keyword (doing so throws a `TypeError`).

*One-liner: ES6 `class` JavaScript ke purane prototype system ke upar ek modern, clean aur strict syntax hai.*

Read more in the [MDN Guide: Using Classes](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Using_classes) and [Class basic syntax on javascript.info](https://javascript.info/class).

---

## 11. The Four Pillars in JavaScript

Let us see how each of the four pillars from Part 1 is actually written in modern JavaScript.

### 11.1 Encapsulation in JS (Closures & Private `#` Fields)

Historically, JavaScript did not have a `private` keyword. Developers used **Closures** (variables trapped inside a function scope) or a naming convention like `_balance` (which was only a polite warning, not real privacy).

Today, modern JavaScript has **true private class fields and methods** using the **`#` (hash) prefix**. Anything starting with `#` cannot be read or changed from outside the class—JavaScript will throw a `SyntaxError` if you even try!

```javascript
class BankAccount {
  #balance = 0; // Truly private field

  constructor(owner, initialDeposit) {
    this.owner = owner;
    if (initialDeposit > 0) {
      this.#balance = initialDeposit;
    }
  }

  // Private helper method
  #logTransaction(type, amount) {
    console.log(`[${type}] ₹${amount} for ${this.owner}`);
  }

  deposit(amount) {
    if (amount <= 0) return;
    this.#balance += amount;
    this.#logTransaction("DEPOSIT", amount);
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount("Rohan", 1000);
acc.deposit(500);
console.log(acc.getBalance()); // 1500
// console.log(acc.#balance);  // SyntaxError: Private field '#balance' must be declared in an enclosing class
```

*One-liner: Modern JavaScript mein `#` prefix lagakar hum kisi bhi field ya method ko 100% private bana sakte hain.*

Learn more on [MDN Private class features](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Classes/Private_class_features) and [Private and protected properties on javascript.info](https://javascript.info/private-protected-properties-methods).

### 11.2 Abstraction in JS

JavaScript does not have `abstract` or `interface` keywords (unlike TypeScript or Java). However, you can still practice **Abstraction** in two ways:

1. **Hiding complexity behind clean public methods** (using `#` private methods for internal steps and exposing only simple methods like `checkout()`).
2. **Simulating an Abstract Class** using `new.target` inside the constructor so nobody can instantiate the base class directly:

```javascript
class Shape {
  constructor() {
    if (new.target === Shape) {
      throw new Error("Cannot instantiate abstract class Shape directly!");
    }
  }

  area() {
    throw new Error("Child class must implement area() method!");
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }

  area() {
    return Math.PI * this.radius ** 2;
  }
}

// new Shape(); // Error: Cannot instantiate abstract class Shape directly!
const c = new Circle(5);
console.log(c.area().toFixed(2)); // "78.54"
```

*One-liner: JavaScript mein `abstract` keyword nahi hota, par `#` private methods aur `new.target` check se hum abstraction achieve kar sakte hain.*

### 11.3 Inheritance in JS (`extends` and `super`)

To inherit from another class in JavaScript, we use the **`extends`** keyword. Inside the child class:

- `extends` automatically links `Child.prototype` to `Parent.prototype` (for instance methods) and `Child` to `Parent` (for static methods).
- If the child class has its own `constructor`, it **must call `super(...)` before using `this`**. `super(...)` runs the parent's constructor to initialize `this`.
- You can also use `super.methodName()` to call a parent's method inside an overridden child method.

```javascript
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a sound.`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // Must be called before `this`!
    this.breed = breed;
  }

  speak() {
    super.speak(); // Calls Animal's speak()
    console.log(`${this.name} barks! Woof!`);
  }
}

const dog = new Dog("Bruno", "Labrador");
dog.speak();
// Output:
// Bruno makes a sound.
// Bruno barks! Woof!
```

*One-liner: `extends` se child class parent se judti hai, aur `super()` parent ke constructor ya method ko call karne ke kaam aata hai.*

Read more at [Class inheritance on javascript.info](https://javascript.info/class-inheritance).

### 11.4 Polymorphism in JS (Method Overriding & Duck Typing)

JavaScript supports **Runtime Polymorphism** through **Method Overriding**, just like in the `Dog.speak()` example above. Because JavaScript is dynamically typed, it also shines at **Duck Typing** ("If it walks like a duck and quacks like a duck, it is a duck"). You do not need two classes to share the same parent class to use them polymorphically—as long as both objects have the same method name, your code will work!

```javascript
class CreditCard {
  pay(amount) {
    console.log(`Paid ₹${amount} using Credit Card.`);
  }
}

class UPI {
  pay(amount) {
    console.log(`Paid ₹${amount} using UPI.`);
  }
}

function processPayment(paymentMethod, amount) {
  // Polymorphic call: works for ANY object that has a .pay() method!
  paymentMethod.pay(amount);
}

processPayment(new CreditCard(), 500); // Paid ₹500 using Credit Card.
processPayment(new UPI(), 250);        // Paid ₹250 using UPI.
```

*One-liner: JavaScript mein alag-alag classes agar same method naam (jaise `pay()`) rakhein, toh ek hi function un sabke saath polymorphism ki tarah kaam kar sakta hai.*

---

## 12. Advanced JavaScript OOP

### 12.1 Static Properties, Methods, and Blocks

Normally, properties and methods belong to *instances* (objects created with `new`). Sometimes, however, you want a helper method or a constant that belongs to the **Class itself**, not to any individual object. We use the **`static`** keyword for this. You call static methods directly on the class (`User.compareAge(u1, u2)`), not on an instance (`u1.compareAge()` will fail).

```javascript
class MathHelper {
  static PI = 3.14159;

  // Static initialization block (runs once when class is defined)
  static {
    console.log("MathHelper class initialized!");
  }

  static circleArea(radius) {
    return this.PI * radius * radius;
  }
}

console.log(MathHelper.circleArea(10)); // 314.159
```

*One-liner: `static` cheezein class ke individual objects ke liye nahi, balki khud Class ke upar direct use karne ke liye hoti hain.*

More details: [Static properties and methods on javascript.info](https://javascript.info/static-properties-methods).

### 12.2 Type Checking with `instanceof`

The `instanceof` operator checks whether an object belongs to a certain class (or any of its parent classes) by walking up the object's prototype chain.

```javascript
console.log(dog instanceof Dog);    // true
console.log(dog instanceof Animal); // true
console.log(dog instanceof Object); // true
```

*One-liner: `instanceof` check karta hai ki koi object kisi specific class (ya uski parent class) se bana hai ya nahi.*

### 12.3 Composition and Mixins in JavaScript

In JavaScript, a class can only `extends` **one** parent class. What if you want a class to reuse behaviors from multiple sources? We use **Mixins** (a form of Composition). A mixin is an object or function that adds extra methods to a class without using inheritance.

```javascript
const canFly = {
  fly() {
    console.log(`${this.name} is flying!`);
  }
};

const canSwim = {
  swim() {
    console.log(`${this.name} is swimming!`);
  }
};

class Duck {
  constructor(name) {
    this.name = name;
  }
}

// Mix behaviors into Duck.prototype
Object.assign(Duck.prototype, canFly, canSwim);

const donald = new Duck("Donald");
donald.fly();  // "Donald is flying!"
donald.swim(); // "Donald is swimming!"
```

*One-liner: Mixins ek tarika hai jisse hum bina multiple inheritance ke alag-alag capabilities ko kisi class ke prototype mein jod sakte hain.*

Read more: [Mixins on javascript.info](https://javascript.info/mixins).

### 12.4 Extending Built-in Classes

In JavaScript, you can even inherit from built-in classes like `Array`, `Map`, or `Error` to create custom versions with extra features! For example, creating a `CustomError` class for your app is a very common real-world practice:

```javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

const err = new ValidationError("Email is invalid", "email");
console.log(err instanceof Error);           // true
console.log(err instanceof ValidationError); // true
console.log(`${err.name} on ${err.field}: ${err.message}`);
```

*One-liner: JavaScript mein hum `Array` ya `Error` jaisi built-in classes ko bhi `extends` karke apni custom classes bana sakte hain.*

### 12.5 Property Descriptors (`Object.defineProperty`)

Every property on a JavaScript object actually has hidden settings (flags) called **Property Descriptors**:

- `writable`: If `false`, the property value cannot be changed.
- `enumerable`: If `false`, the property will not show up in `for...in` loops or `Object.keys()`.
- `configurable`: If `false`, the property cannot be deleted and its descriptors cannot be changed.

You can control these flags using `Object.defineProperty()`:

```javascript
const config = {};

Object.defineProperty(config, "API_KEY", {
  value: "secret-123",
  writable: false,     // Cannot be overwritten
  enumerable: false,   // Hidden from Object.keys(config)
  configurable: false  // Cannot be deleted
});

config.API_KEY = "hacked"; // Silently fails (or throws TypeError in strict mode)
console.log(config.API_KEY); // "secret-123"
```

*One-liner: `Object.defineProperty` se hum kisi property par strict rules laga sakte hain ki wo change ho sake, loop mein dikhe, ya delete ho sake ya nahi.*

---

## 13. Common Pitfalls and Best Practices in JS OOP

To write production-quality OOP code in JavaScript, keep these practical tips in mind:

- **Watch out for losing `this` in callbacks:** When you pass a class method as a callback (like `button.addEventListener("click", user.greet)`), `this` becomes `button` or `undefined`, not `user`. Fix it by using `.bind(this)` or an arrow function wrapper `() => user.greet()`.
- **Do not use Arrow Functions for prototype methods if you want memory efficiency:** Defining `greet = () => {}` as a class field creates a new function copy on *every single instance*, whereas `greet() {}` shares one method on the prototype. Only use arrow class fields when you specifically need `this` locked for callbacks (like React event handlers).
- **Never share mutable objects/arrays directly on a `prototype`:** If you put `User.prototype.tags = []`, all users will share the exact same array! Always initialize instance data inside `constructor()`.
- **Prefer `#` private fields over `_` convention:** Use `#` for real encapsulation in modern environments.
- **Keep inheritance shallow:** Avoid going deeper than 2–3 levels of `extends`. Prefer small, composed classes or mixins for complex behaviors.

*One-liner: `this` ko callbacks mein khone se bachayein, shared prototype par mutable data na rakhein, aur inheritance ko hamesha chota aur clean rakhein.*

---

## Recommended Articles for Further Reading

If you want to explore any topic in even deeper detail, these are the best, most trusted articles on the web:

### General OOP & Concepts
1. **freeCodeCamp:** [OOP Meaning – What is Object-Oriented Programming?](https://www.freecodecamp.org/news/oop-meaning-what-is-object-oriented-programming/) — Great beginner-friendly breakdown of OOP principles.
2. **MDN Web Docs:** [Object-oriented programming overview](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object-oriented_programming) — Explains classical OOP concepts alongside how they map to JavaScript.

### JavaScript Prototypes & Classes (Deep Dives)
3. **JavaScript.info:** [Prototypal inheritance](https://javascript.info/prototypal-inheritance) — The clearest explanation of `[[Prototype]]` and the prototype chain.
4. **JavaScript.info:** [F.prototype](https://javascript.info/prototype-inheritance) — How constructor functions and `new` work under the hood.
5. **JavaScript.info:** [Class basic syntax](https://javascript.info/class) — Complete walkthrough of ES6 classes.
6. **JavaScript.info:** [Class inheritance](https://javascript.info/class-inheritance) — Deep dive into `extends`, `super`, and overriding.
7. **JavaScript.info:** [Private and protected properties and methods](https://javascript.info/private-protected-properties-methods) — Encapsulation in modern JavaScript.
8. **JavaScript.info:** [Static properties and methods](https://javascript.info/static-properties-methods) & [Mixins](https://javascript.info/mixins) — Advanced class patterns.

### Official MDN References
9. **MDN Guide:** [Using Classes](https://developer.mozilla.org/docs/Web/JavaScript/Guide/Using_classes) — Official step-by-step JavaScript classes guide.
10. **MDN Reference:** [Classes in JavaScript](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Classes) — Complete technical reference for all class features.
