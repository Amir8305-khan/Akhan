
// function changeText(event){
//     console.log(event);
//     let fpara=document.getElementById('fpara');
//     fpara.textContent='Hello Babbar';
// }
// let fpara=document.getElementById('fpara');
// fpara.addEventListener('click',changeText);
''''''''''''''''''''''''''''''
// function changeStyle(){
//     let ffpara=document.getElementById('fpara');
//     ffpara.setAttribute('class','amir');
//     ffpara.style.cssText='background-color:green; color:blue; font-size:20px';
// }
// let ffpara=document.getElementById('fpara');
// ffpara.addEventListener('click',changeStyle);
// ffpara.removeEventListener('click',changeStyle);

// let anchor=document.getElementById('fanchor');
// anchor.addEventListener('click',function(event){
//     event.preventDefault();
//     anchor.textContent='Click done bhai'

// })
 
// let paras=document.querySelectorAll('p');
// function alertPara(event){
//     alert("you have click on para: "+event.target.textContent);
// }
// for(let i=0; i<paras.length; i++){
//     let para=paras[i];
//     para.addEventListener('click',alertPara);
// }
// let mydiv=document.getElementById('wrapper');
// function alertDiv(event){
//     if(event.target.nodeName==='SPAN'){
//    alert("you have click on :"+event.target.textContent);

//     }
// }
// mydiv.addEventListener('click',alertDiv);
 
// Dom Content Loaded

// let firstpara=document.querySelector('#firstpara');
// firstpara.addEventListener('DOMContentLoaded',function(){
//     let fpara=document.getElementById('firstpara');
//     fpara.innerHTML='html is loaded';
// })
    let newElement=document.querySelector('#fpara');

   function changeText(){
    newElement.textContent='hello ji';
 }
   let newElements=document.querySelector('#fpara');
   newElement.addEventListener('click','changeText');