// let obj={
//     age:20,
//     weight:60,
//     height:5.6
// } ;
// console.log(obj);
// obj.color='white';
// console.log(obj);
// obj.name='shekh amir';
// obj.marks=500
// console.log(obj);

// let obj={
//     age:20,
//     weight:60,
//     height:5.6
// } ;
// console.log(obj);
// let dest={...obj};
// console.log(dest);
// dest.age=40;
// console.log(dest);
// let obj={
//     age:20,
//     weight:60,
//     height:5.6
// };
// let obj1={name:'shekh amir',speed:12.5};
// let obj2=Object.assign({},obj,obj1);
// console.log(obj2);
let obj={
    age:20,
    weight:60,
    height:5.6
} ;

let obj2={};
for(let key in obj){
    let newKey=key;
    let newValue=obj[key];
    obj2[newKey]=newValue;
}
obj.age=30;

console.log(obj);
console.log(obj2);
