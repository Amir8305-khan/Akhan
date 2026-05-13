// // code 1
// let t1=performance.now();

// for(let i=1; i<=100; i++){
//     let para=document.createElement('p');
//     para.textContent='This is para'+i;
//     document.body.append(para);
// }
// let t2=performance.now();
// console.log("total time by code 1:"+(t2-t1));

// // code 2
// let t3=performance.now();
// let mydiv=document.createElement('div');
// for(let i=1; i<=100; i++){
//     let para=document.createElement('p');
//     para.textContent='This is para '+i;
//     mydiv.appendChild(para);
// }
// document.body.appendChild(mydiv);
// let t4=performance.now();
// console.log("total time by code 2: "+(t4-t3));

// best code
let fragment=document.createDocumentFragment();
 for(let i=1; i<=100; i++){
    let para=document.createElement('para');
    para.textContent='This is para '+i;
    // no reflow no repaint
    fragment.appendChild(para);
 }
//  take 1 reflow take 1 repaint
 document.body.appendChild(fragment);