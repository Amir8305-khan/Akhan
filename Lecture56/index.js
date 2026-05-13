

// let firstPromise=new Promise((resolve,reject)=>{
//     setTimeout(function sayMyName(){
//         console.log("My Name Is Amir");
//     },1500);
//    resolve(1);

// });
 
// let promise1=new Promise((resolve,reject)=>{
//     let success=false;
//     if(success){
//       resolve("promise fulfilled");
//     }
//     else{
//         reject("promise rejected");
//     }
// });
// promise1.then((message)=>{
//     console.log("Then ka message "+message);
    
// });
// promise1.catch((error)=>{
//     console.log("Error: "+error);
// });
// promise1.finally((message)=>{
//     console.log("main to final hu chalunga hi chalunga");
// })



let promise1=new Promise((resolve,reject)=>{
    setTimeout(resolve,1000,'First');
})

let promise2=new Promise((resolve,reject)=>{
    setTimeout(resolve,2000,'Second');
})

let promise3=new Promise((resolve,reject)=>{
    setTimeout(resolve,4000,'Third');
})
promise.all([promise1,promise2,promise3])
.then((values)=>{
    console.log(values);
});
