// Object

// singleton
// Object.create

// object literals

const myObj = {}

const mySym = Symbol("key1") // ye ham ne ek symbol creat kiyaa hai. jis se ham ise object main Key ki trh use kar payenge. 

const jsUser = {

  name: "Fahraj",

  age: 19,

  [mySym]: "myKey1", // this is for Symbol

  location: "Bihar",

  "full Name": "Md Fahraj Alam",  // Only acses with Squre Notetion.

  greeting: function(){
    console.log(`Hello ${this.name}`);
    console.log(this)
  }
  // ye Object ke andar ek Funtion hai jise ham "Method" Khte hai.
  // yhaa this se ham is object ki vlues ko refrence kar sakte hai. 
  // ham is methods ko kis or object main assine bhi kar sakte hai. uske refrence se.


}

jsUser.greeting()


console.log(this)



// console.log(jsUser.age) 

// dot notation se ham object ki valuse ko acses kar sakte hai. lekin agar key ko ham se spacificly String kar ke dala hai tab nhi kar sakte hai.


// console.log(jsUser["full Name"]) 

// ham valus acses Squre Noteion se bhi kar sakte hai. and is se ham Spcific string kes ko bhi acses kar sakte hai. 

// console.log(jsUser.greeting());

// aise hi ham Methods ko bhi acses and use kar kar sakte hai. 
  
jsUser.age = 20 

// dot Notetion se ham Object ki vlues ko chnge and acses dono kar sakte hai. 

// Object.freeze(jsUser) 

// is se ham object ko fress kar sakte hai. jise se ham us ki values ko manuplet nhi kar payenge. 

jsUser.age = 22 

// ye vlue propogate nhi hogi q ki ham ne pahle hi object ko frees kar diyaa hai. 


jsUser.email = "fahraj@google.com" 

// ham dot and Squre notetion ki help se object main values and keys add bhi kar sakte hai. (but object fress nhi hona chiye)

const regularUser = {
    email: "some@gmail.com",
    fullname: {
        userfullname: {
            firstname: "hitesh",
            lastname: "choudhary"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname);

// ham aise kis deep object ke propertise ko acssec kar sakte hai.









// --------------------------------------------


const course = {
  course: "js Hindi",
  Price: "1000",
  Teacher: "Fahraj"
}

// console.log(course.Price)

const {Price} = course
const {Teacher: sir} = course

// ham aise kisi bhi Obeject ko Destructure kar sakte hai jis se hame baar baar Dot Notetions ka use nhi karnaa padtaa hai. 

// console.log(Price);
// console.log(sir);


/* Objects Metods






*/



