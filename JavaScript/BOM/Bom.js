//BOM-BROWSER OBJECT MODEL--


//u can use alert()  w/o using window also
// window.alert("Logged in Sucessfully")

//window.confirm----ok(true)// cancel(false)

// let userInput=window.confirm("are you sure")
// console.log(userInput);

//window.promp


// let age=window.prompt("enter the age")
// console.log(age);


//windown.open--programmatical navigation

// function handleClick()
// {
//     if(true)
//     {
//         // window.open(
//         //     'https://www.google.com',
//         //     '_blank',
//         //     "width:400px, height=500px"
//         // )

//         window.close()
//     }
// }



//TASK

// let Englis=window.prompt("enter the marks")
// console.log(Englis);
// console.log(typeof Englis);
// console.log(Number(Englis));

// let Maths=window.prompt("enter the marks")
// console.log(Maths);
// console.log(typeof Maths);
// console.log(Number(Maths));


// let Hindi=window.prompt("enter the marks")
// console.log(Hindi);
// console.log(typeof Hindi);
// console.log(Number(Hindi));


// let Kannada=window.prompt("enter the marks")
// console.log(Kannada);
// console.log(typeof Kannada);
// console.log(Number(Kannada));


// let Science=window.prompt("enter the marks")
// console.log(Science);
// console.log(typeof Science);
// console.log(Number(Science));


// let res=(Englis+Maths+Hindi+Kannada+Science)/100
// console.log(res);


//LOCATION OBJECT

// console.log(location.href);
// console.log(location.pathname);
// console.log(location.host);
// console.log(location.hostname);
// console.log(location.port);

// //loaction.assign("https://www.google.com")

// function handlereload()
// {
//     location.reload()
// }


//HISTROY OBJECT
// function handleClick()
// {
// console.log("hi");
// history.go(0)
// }








//STORAGE OBJECT

//1.local storage--
// let email='vaish@gmail.com'
// let pwd="vaish@09"

// localStorage.setItem(email,pwd)

// let gettingDatafromBrowser=localStorage.getItem('vaish@gmail.com')
// console.log(gettingDatafromBrowser);

//2.session storage
let email='bhav@gmail.com'
let pwd="bhav@09"

sessionStorage.setItem(email,pwd)
let gettingDatafromBrowser=sessionStorage.getItem(email)
console.log(gettingDatafromBrowser);







