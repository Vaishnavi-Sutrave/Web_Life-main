//handling form
let inputField=document.getElementById("input")

inputField.addEventListener("change",handlingInput)

let inputValue=''
function handlingInput(e){
    inputValue=e.target.value
}

let btn=document.getElementsByTagName("button")[0]

btn.addEventListener('click',handlingClick)

function handlingClick(e){
    e.preventDefault()


    //create a image elemet
    let img=document.createElement("img")
    img.setAttribute('src',inputValue)
    img.setAttribute("alt",'Flower')

    img.style.width="100px"
    img.style.height="100px"
    img.style.borderRadius="50%"

    console.log("Flower Bouqet");
    document.body.append(img)
    
    
    //
}