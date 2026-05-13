// class Human{
    // properties
//      age=20;
//      #weight=80;
//      height='5 feet';
//      // method or function
//      walking(){
//         console.log("i am walking", this.#weight);
//      }
//      get fetchWeight(){
//         return this.#weight;
//      }
//      set modifyWeight(val){
//          this.#weight=value;

//      }
//      running(){
//         console.log("i am running");
//      }
// }
// let obj=new Human();
// console.log(obj.age);
// obj.walking();
// obj.running();
// class Human{
//     age=20;
//     weight=60;
//     height='6 feet';
//     #name='shekh amir';
//     walking(){
//         console.log("i am walking");
//     }
//     running(){
//         console.log("i am running");
//     }
//     get fetchName(){
//         return this.#name;
//     }
//     set modifyName(fullName){
//         this.#name=fullName;

//     }

// }
// let obj=new Human();
// console.log(obj.age);
// console.log(obj.weight);
// obj.walking();
// obj.running();
// class Human{
//     age;
//     weight;
//     #name="shekh amir";
//     height='5.6 feet';
//     constructor(newAge, newWeight,newName){
//         this.age=newAge;
//         this.weight=newWeight;
//         this.#name=newName;
//     }
//     walking(){
//         console.log(" i am walking");

//     }
//     running(){
//         console.log("i am running");
//     }
//     get fetchName(){
//         return this.#name;
//     }
//     set modifyName(fullName){
//         this.name=fullName;
//     }
// }
// let obj=new Human(20,60,'shekh amir');
// console.log(obj.age);
// console.log(obj.weight);
// console.log(obj.fetchName);
// function sayname(myName='ji arbaj'){
//     console.log("my name is ",myName);
// }
// sayname('amir');
// function sayName(fName='amir',lName='khan'){
//     console.log(fName,lName);
// }
// sayName('shekh amir','arbaj');
// function sayName(fName='uday',lName=fName.toUpperCase()){
//     console.log("my name is :",fName,"",lName);
// }
// sayName();
// function solve(value={age:15,wt:60,name:'amir'}){
//     console.log("HELLO JII",value);
// }
// solve();
// function solve(value=['shekh','amir','khan']){
//     console.log("HELLO JII",value);
// }
// solve();
// function solve(value='rahul'){
//     console.log("HELLO JII",value);
// }
// solve(undefined);
// default parameter me function pass kar sakte hai 
function getAge(){
    return 190;

}
function utility(name='amir',age=getAge()){
    console.log(name,' ',age);

}
utility();
