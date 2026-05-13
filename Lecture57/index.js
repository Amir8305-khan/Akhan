async function getData(params) {
    setTimeout((sayMyName=>{
        console.log("I am inside of setTimeout")
    }),1000);
    
}
let output=getData();