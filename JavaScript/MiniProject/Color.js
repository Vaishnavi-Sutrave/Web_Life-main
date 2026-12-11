let input=document.getElementsByTagName('input')[0]
let ApplyBtn=document.getElementById('btn2')
let RandomBtn=document.getElementById('btn1')

//apply color
ApplyBtn.addEventListener('click',function(e){
    console.log("hi");

    e.preventDefault()
    console.log("hello");
    
    let value=input.value

    document.body.style.backgroundColor=value
    input.value =""   
})


//random color

RandomBtn.addEventListener('click',function(e){
    

    e.preventDefault()

    let r=Math.floor(Math.random()*256)
    let g=Math.floor(Math.random()*256)
    let b=Math.floor(Math.random()*256)


    let randomColor=`rgb(${r}, ${g}, ${b})`

    document.body.style.backgroundColor=randomColor

    
    
})