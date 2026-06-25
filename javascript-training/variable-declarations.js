//var
//let
//const

// these three different variable declaryion

//1. Initaiization
//2.Reassignment
//Re-declaration
//scope


// Initailization - Adding the values at the time of declaration

var a; // Not required the store the data at the begining
let b; // Not required the store the data at the begining
const c=10; // It is mandatory the store the data at the begining


// Reassignment --> changing the oroginal value
a=10; // var will allow reassignment
b=20; // let will allow reassignment
//c=30; // const wont allow reassignment

//3. Re-declaration -- declaring the same value again and again
var a="Mani"; // var will allow redeclation
//let b="Ravi" // let wont allow redeclation
//const c="Bala"// const wont allow redeclation

//scope - The are of the program where the variable is accessible

//var--> not block scoped
//let -->  block scoped
//cpnst--> not block scoped

{
    let x =16;
    var y=20
    const z=30

    //console.log(x);
    //console.log(y);
   // console.log(z);

}

    //console.log(x);
    console.log(y);
   // console.log(z);