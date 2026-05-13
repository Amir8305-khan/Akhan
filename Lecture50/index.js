// compile time error
// syntax error
// console.log(1;

// runtime error;
// let x;
// console.log(x);


// try{
//     console.log("you are in try block")
//     console.log(x);
//     console.log('try block end here');
// }
// catch(error){
//     console.log("i am inside catch block");
//     console.log("your error is here",error);
// }
// finally{
//     console.log(" i will run everytime, as i am finally block")
// }

// let's create a cumtom error


// try{
//     console.log(x);

// }
// catch(error){

//     throw new Error("Bhai pehle declare karo phir print karna");
// }

// try{
//     console.log(x);
// }
// catch(e){
//     throw new Object('phele declare karo phir print karna')
// }
let error=100;
if(error==100){
    throw new Error("Invalid Json")
}

