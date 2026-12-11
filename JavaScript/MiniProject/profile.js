
// handling form

// fetching image input field
let imgField = document.getElementById("img")

// fetching name input field
let nameField = document.getElementById("name")

// fetching age input field
let ageField = document.getElementById("age")

// fetching address input field
let addressField = document.getElementById("address")


// declaring variables to store input values
let imgValue = ''
let nameValue = ''
let ageValue = ''
let addressValue = ''


// adding change event listener for image
imgField.addEventListener("change", handlingImage)

function handlingImage(e) {
    imgValue = e.target.files[0]
}


// adding change event listener for name
nameField.addEventListener("change", handlingName)

function handlingName(e) {
    nameValue = e.target.value
}


// adding change event listener for age
ageField.addEventListener("change", handlingAge)

function handlingAge(e) {
    ageValue = e.target.value
}


// adding change event listener for address
addressField.addEventListener("change", handlingAddress)

function handlingAddress(e) {
    addressValue = e.target.value
}


// fetching submit button
let btn = document.getElementsByTagName("button")[0]

// adding click event listener
btn.addEventListener("click", handlingClick)

function handlingClick(e) {

    // preventing default form submission
    e.preventDefault()

    // creating a div element
    let profile = document.createElement("div")

    // creating an image element
    let img = document.createElement("img")

    // displaying selected image
    img.setAttribute("src", URL.createObjectURL(imgValue))
    img.setAttribute("alt", "Profile Image")

    // applying styles to image
    img.style.width = "100px"
    img.style.height = "100px"
    img.style.borderRadius = "50%"

    // creating name element
    let name = document.createElement("h3")
    name.innerText = "Name: " + nameValue

    // creating age element
    let age = document.createElement("p")
    age.innerText = "Age: " + ageValue

    // creating address element
    let address = document.createElement("p")
    address.innerText = "Address: " + addressValue


    // appending all elements into profile div
    profile.append(img)
    profile.append(name)
    profile.append(age)
    profile.append(address)

    // appending profile div into body
    document.body.append(profile)

    console.log("Profile Created")
}
