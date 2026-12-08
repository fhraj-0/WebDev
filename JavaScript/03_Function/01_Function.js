// function

function sayHello(name = "Fahraj"){
  console.log(`Hi, ${name}!`)
}


sayHello   
// Ye hai Function ka refrence.

// sayHello("fahraj") 
// Ye hai function ka Excution. ise fnc invoc karna bhi kahte hai.

const result = sayHello("fahraj") 

// console.log("A", result); 

// yha result undifine arhi hai q ki ham ne function se kuch bhi return nhi kyaa hai. isliye binaa return kiye funtion se kuch bhi bahar nhi ataa hai.

function add(num1, num2){
  // let sum = num1 + num2;
  // return sum

  return num1 + num2

  console.log("any thing") // ye excute nhi hoga. 
}

const sum = add(10, 5)
// ab mujhe cansole.log karna hoga tab ki value print hogi q ki abhi tak ham ne kahibhi console.log karne ko nhi kahaa hai.  or return sirf value return kartaa hai wo print nhi kartaa hai value ko. 

// console.log(sum) 

// ab yhaa undifine nhi aayegaa q ki ham ne sum return  kiyaa hai. 


 