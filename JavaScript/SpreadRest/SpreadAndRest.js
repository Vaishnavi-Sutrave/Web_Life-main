//spread--it used to unpack
//rest--it is used to pack

let array=['samosa','kachori','pav bhaji','pani puri']
let copiedArray=array
console.log("Before Adding");
console.log(copiedArray);
console.log(array);
copiedArray.push('blahhhh')
console.log("After adding");
console.log(copiedArray);
console.log(array);




//COPYING BY USING SPREAD OPERATOR
// let array=['dia','sanj','pri','creep']
// let copiedArray=[...array]
// copiedArray.push('xyz')
// console.log(array);
// console.log(copiedArray);

//combining multiple arrays

// let arr1=["raja","rani"]

// let ar2=["somu","bheemu"]

// let updatedArray=[...arr1,...ar2]

// console.log(updatedArray);

//updating an array

// let arr1=["raja","rani"]

// let updatedArray=[...arr1,"somu"]

// console.log(updatedArray);

//min and max

// let arr=[1,2,3,4,5]

// console.log(Math.min(...arr));  //1

// console.log(Math.max(...arr));  //5

//spread with objects

// let info1={
//     name:"somu",
//     age:22
// }

//console.log(info);

// let copiedObject={...info}

// info.flag="true"

// console.log("Original object:",info);

// console.log("Copied object:",copiedObject);

//merging 2 objects

// let info1={
//     name:"somu",
//     age:22
// }

// let info2={
//     name:"rani",
//     age:30
// }
// let newObject={...info1,...info2}

// console.log(newObject);

//spread with functions

// function add(a,b,c,d,e){
//     let res=a+b+c+d+e
//     console.log(res);
    
// }
// let marks=[20,50,80,90,68]

//add(marks[0],marks[1],marks[2],marks[3],marks[4],marks[5])    //308

//add(...marks)        //308 using spread

//spread with strings

// let str="javascript"

// console.log([...str]);


//rest operator: It is used to unpack the values

// function add(...marks) {
//     console.log(marks);

//     let res = 0;

//     for (let mark of marks) {
//         res = res + mark;
//     }

//     console.log("Total Marks:", res);
// }

// add(10, 20, 30, 40, 50);  //150

// add(10,20)                //30

// function student(firstName, lastName, ...marks) {

//     console.log("First Name:", firstName);
//     console.log("Last Name:", lastName);

//     let total = 0;

//     for (let mark of marks) {
//         total += mark;
//     }

//     console.log("Marks:", marks);
//     console.log("Total Marks:", total);
// }

// let marks = [92, 86, 80, 90, 71];

// student("Bhavana", "Achar", ...marks);

//array destructuring with rest op

// let arr = [1, 2, 3, 4, 5, 6, 120, 240, 360, 420];

// let [num1, num2, ...others] = arr;

// console.log(num1);   //1
// console.log(num2);   //2
// console.log(others);  //[3,4,5,6,120, 240, 360, 420]
// console.log(...others);  //3 4 5 6 120 240 360 420

//object destructuring with rest op

// let student = {
//     firstName: "Bhavana",
//     lastName: "Achar",
//     age: 22,
//     course: "MBA",
//     marks: 90,
//     city: "Bangalore"
// };

// let { firstName, lastName, ...others } = student;

// console.log(firstName);   //Bhavana
// console.log(lastName);    //Achar
// console.log(others);      //{ age: 22, course: 'MBA', marks: 90, city: 'Bangalore' }