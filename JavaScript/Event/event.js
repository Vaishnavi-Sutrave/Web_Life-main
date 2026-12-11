//inline event

function handlingClick()
{
    console.log("The event is handled");
    
}

//assigningEvent
// let btn=document.getElementById('btn')
// btn.onclick=function print()
// {
//     console.log("hello");
    
// }

//AddEventListen--accepts 2 events(event name, what happens)--noo need to press th button, just hover it , and it gets changed  
// let btn=document.getElementById('btn')
// btn.addEventListener("mouseenter",function ()
// {
//     console.log("It has entered with mouse");
    
// })

//EventObject--pointer Object
let btn=document.getElementsByTagName('button')[0]

function handlingClick(e){
    console.log("hello");
    console.log(e.target);
    
    
}
// btn.addEventListener('click',function(e)
// {
//     console.log(e.target.innerText);
    
// })

btn.addEventListener('click',handlingClick)
