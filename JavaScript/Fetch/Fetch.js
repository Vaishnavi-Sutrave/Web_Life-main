//Handling Fetch method

// let data=fetch('',{
//     method:"GET"
// })

// let data=fetch('https://github.com/')
// console.log(data);



// let data=fetch('https://api.github.com/users')
//   .then((result) => {
//     return result.json()
//   })
//   .then((finalData)=>{
//     console.log(finalData);
//   })
//   .catch((err)=>
// {
//     console.log(err);
    
// })

//Handling using async and await
// async function Handling(){
//     try{
//         let result=await fetch('https://api.github.com/users')
//         let finalData=await result.json();
//         console.log(finalData);
//         console.log("data is handled");
//     }
//     catch(error)
//     {
//         console.log("it is failed:",error);
        
//     }
    
// }
//    Handling();

//handling using then and catch 
function handling()
{
    fetch('https://api.github.com/users')
    .then((result)=>{
        return result.json();
    })
    .then((finalData)=>{
        console.log(finalData);
        console.log("data is handled");
        
        
    })
    .catch((err)=>{
        console.log(err);
        
    })
}
handling()