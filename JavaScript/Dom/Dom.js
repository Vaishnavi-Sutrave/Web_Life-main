//u get html content
// console.log(window.document);
// console.log(document);

//Dom Manipulation
//1.Selecting html elements

//i. geteElementById()
let heading=document.getElementById('head')
console.log(heading);

//ii. getElementByClassName--html collections
// let heading=document.getElementsByClassName('head')
// console.log(heading);

//iii.getElementsByTagName--html collection
// let heading=document.getElementsByTagName('h2')
// console.log(heading);

//iv.querySelector---it sele ts the first matching thing
// let head=document.querySelector('h2')
// console.log(head);

//v.querySelectorAll
// let head=document.querySelectorAll('h2')
// console.log(head);


///nodelist
//html collection

//2.Modifying html content
//i.innerhtml--get or set html content

let section=document.getElementsByTagName('section')[0]
// console.log(section);

// console.log(section.innerHTML);

section.innerHTML='<h2>Vaishnavi</h2>'    ///whatever the data we have placed it doesnt display in place of that what we add in js that gets displayed 











