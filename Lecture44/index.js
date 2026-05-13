// let obj={name:"amir",
//      age:22, 
//      weight:60,
//      height:"5 feet",
//      greet:function(){
//         console.log("hello ji kese ho sare")
//      }
//     };
// console.log(obj);
// obj.greet();
// console.log(typeof(obj));
// let obj={"first name":"shekh", 
//     "last name":"amir",
//      age:22, weight:60,
//       height:"5 feet",
//       show:function(num1, num2){
//         return num1+num2;
//       }

// }
// console.log(obj);
// let ans=obj.show(10,20);
// console.log(ans);
// let obj2=obj;

// creation of array
// let arr=[1,2,3,4,5,6];
// console.log(arr);
// let arr=[10,20,30,40,50,60,70,80];
// console.log(arr);
// let arr=new Array(10,20,30,"amir",40,50);
// console.log(arr);
// console.log(typeof(arr));
// console.log(arr[3]);
// for(let i=0; i<arr.length; i++){
//     console.log(arr[i]); 
// }
// let arr=[10,93,43,43,12,121,41];
// console.log(arr);
// let arr=new Array(10,20,40,"amir");
// arr.push(100);
// arr.push(300);
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.push("amir khan");
// console.log(arr);
// arr.shift();
// console.log(arr);
// arr.unshift(9);
// console.log(arr);
// arr.unshift("ami");
// console.log(arr);
// let ans= arr.slice(1,4);
// console.log(ans);  
// console.log(arr);
// arr.splice(1,4,"ha ji");
// console.log(arr);


// let arr=new Array(10,20,30);
// let ansArray=arr.map((number)=>{
//     return number*number;
// })
// console.log(ansArray);
// let arr=new Array(3,4,1,6,8);
// let ans=arr.map((number)=>{
//     return number*number;
// })
// console.log(ans);
// let brr=new Array(10,30,40,59);
//   brr.map((number,index)=>{
//     console.log(number+1);
//     console.log(index);
//   })
//   let arr=new Array(2,4,3,5,1,6);
//  let ans= arr.filter((number)=>{
//     if(number%2===0){
//         return true;
//     }
//     else{
//         return false;
//     }
//   })
//   console.log(ans);
// let arr=new Array(1,2,'love','kunal',null);
//  let ans=arr.filter((value)=>{
//     if(typeof(value)==='string'){
//         return true;
//     }
//     else{
//         return false;
//     }


// })
//  console.log(ans);
//   let arr=new Array(2,3,5,4,6);
//   let ans=arr.reduce((acc,curr)=>{
//     return acc+curr;
    

//   },0);
//   console.log(ans);
// let arr=[2,1,4,3,6];
// arr.sort();
// console.log(arr);
// console.log(arr.indexOf(4));
//  let ans= arr.find((num=>{
//     if(num>3){
//         return true;
//     }
//  }));
//   console.log(ans)
// let arr=new Array(10,20,30,40,50);
//  arr.forEach((value,index)=>{
//     console.log("number :",value, "index",index);
//  });
// let arr=new Array(10,20,3,40);
// arr.forEach((value,index)=>{
//     console.log("value",value,"index",index);
// })
// let obj={name:'shekh amir', age:22, height:'5 feet'};
// for(let key in obj){
//     console.log(key,'',obj[key]);
// }
// let arr=[10,20,30,40];
// for(let value of arr){
//     console.log(value);
// }
// let arr="amir khan";
// for(let value of arr){
//     console.log(value);
// }
// let arr=[10,20,30, 40];
// function getSum(arr){
//     let len=arr.length;
//     let sum=0;
//     for(let i=0; i<len; i++){
//         sum=sum+arr[i];
//     }
//     return sum;
// }
// let totalSum=getSum(arr);
// console.log(totalSum);
let arr=[10,2030,40]

