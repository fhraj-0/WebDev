/*

> data kis tarh se Store & acsess hote hai. us ke bases pe JS main data types ko 2 categroy main rakha gyaa hai.

> Js is dynamic type language

1. Primitive dataTypes

  string, Number, Boolean, null, undefined, Symbol, BigInt.

2. Non-peimitive/Refrence DataTypes

  Objects, Array, Functions.

*/


let myobj = {
  age: 20
}

let myarry = ["fahraj", "sdaf"]


function myfnc(params) {
  console.log(params)
}

let myund;
let mybig = 2132131231213123n

console.log(typeof(mybig));


//---------------------------------------------------------------

/*

- Stack (primitive) - is main copy miltaa hai. 

- Heep (Non-primitive) - is main refrence milta hai. 

*/