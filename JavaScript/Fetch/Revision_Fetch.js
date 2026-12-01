let data=fetch('ghttp://fakestoreapi.com/products')
    .then((result) => {
    return result.json()
  })
  .then((finalData)=>{
    console.log(finalData);
  })
  .catch((err)=>
{
    console.log(err);
    
})

//async 

async function handling()
{
    try{
    let data=await fetch('http://fakestoreapi.com/products')
    let finalData=await data.json()
    console.log(finalData);
    console.log("data is handled");
    }
    catch(err)
    {
        console.log(err);
    }
}
handling();

//using then and catch
//handling using then and catch 
function handling()
{
    fetch('http://fakestoreapi.com/products')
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
