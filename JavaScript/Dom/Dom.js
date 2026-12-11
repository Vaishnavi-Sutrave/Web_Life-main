//u get html content
// console.log(window.document);
// console.log(document);

//Dom Manipulation
//1.Selecting html elements

//i. getElementById()
// let heading=document.getElementById('head')
// console.log(heading);

//ii. getElementByClassName--html collections
// let heading=document.getElementsByClassName('head')
// console.log(heading);

//iii.getElementsByTagName--html collection
// let heading=document.getElementsByTagName('h2')
// console.log(heading);

//iv.querySelector---it selects the first matching thing
// let head=document.querySelector('h2')
// console.log(head);

//v.querySelectorAll--nodelist
// let head=document.querySelectorAll('h2')
// console.log(head);


///nodelist----- is an array-like collection of DOM nodes (such as HTML elements, text, or comments) returned by browser APIs
//html collection------ is a live, array-like collection of HTML elements returned by older DOM selection methods


// Feature  	NodeList	     HTMLCollection
// Allowed      Any node type     HTML elements only
// Contents		(elements, text, whitespace, comments)


// DOM Updates	Can be static or live	Always live
// Item Access	Index number only (list[0])	Index number, id, or name (list['id'])
// Built-in .forEach()	Yes (supported in modern browsers)	No
// Common Methods	querySelectorAll(), childNodes	getElementsByClassName(), children


//2.Modifying html content
//i.innerhtml--get or set html content---it knows about the html content , it reads based on tags

// let section=document.getElementsByTagName('section')[0]
// // console.log(section);

// // console.log(section.innerHTML);

// section.innerHTML='<h2>Vaishnavi</h2>'    ///whatever the data we have placed it doesnt display in place of that what we add in js that gets displayed 

//ii. innerText-->get or set html context---it reads only in text format
//  let section=document.getElementsByTagName('section')[0]
//  section.innerText= "I slayyyyy"

//
// let div=document.getElementById("container")
// div.innerHTML="<img src='https://freshknots.in/wp-content/uploads/2026/07/12345-1024x1024.jpg' width='200'>";

// //iii.inserting Styling
// let section=document.getElementsByTagName('section')[0]
// section.style.backgroundColor="red"
// section.style.fontSize='90px'

//3.Modifying attribute
// let image=document.getElementsByTagName('img')[0]
//console.log(image.getAttribute('src'));

//setAttribute
// console.log(image.setAttribute("src","https://m.media-amazon.com/images/I/71+LobVauGL._AC_UF894,1000_QL80_.jpg"));

// //removeAttribute
// image.removeAttribute('src')

//hasAttribute
// console.log(image.hasAttribute('src'))

//4.creating html elements from js
// let head=document.createElement('h1')
// head.innerText="Hellllo"
// document.body.append(head)

//creating video
// let video=document.createElement("video")
// video.setAttribute("src","https://cdn.pixabay.com/video/2026/10/22/384550_large.mp4" )
// video.setAttribute("muted","")
// video.setAttribute("loop","")
// video.setAttribute("controls","")
// video.style.height='450px'
// video.style.width='450px'

// document.body.append(video)




// Creating video element
let video = document.createElement("video");

// First source
let src1 = document.createElement("source");

src1.setAttribute("src", "https://cdn.pixabay.com/video/2026/11/09/388064_large.mp4");
src1.setAttribute("type", "video/mp4");

// Second source
let src2 = document.createElement("source");

src2.setAttribute("src", "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4");
src2.setAttribute("type", "video/mp4");

// Appending sources
video.append(src1);
video.append(src2);

// Video attributes
video.setAttribute("controls", "");
video.setAttribute("width", "500");

// Appending video
document.body.append(video);// No newline at end of file









 







