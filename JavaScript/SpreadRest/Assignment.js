//1.Generate a otp
//2.Create a dice
//3.compare 2 dates and which one is earlier
//4.calculate the diff btw 2 dates and days
//5.extract thr random array element

//OTP
// let otp=(Math.floor(Math.random()*9999))
// console.log(otp);

//2.dice
// let dice=(Math.floor(Math.random()*6+1))
// console.log(dice);

//3.

let date1 = new Date("2025-05-10");

let date2 = new Date("2025-03-15");

if (date1 < date2) {
    console.log("Date 1 is earlier");
}

else if (date2 < date1) {
    console.log("Date 2 is earlier");
}

else {
    console.log("Both dates are equal");
}


//4.calculate the diff btw 2 dates and days
let d1 = new Date("2025-05-10");

let d2 = new Date("2025-05-01");

let difference = Math.abs(d1 - d2);

let days = difference / (1000 * 60 * 60 * 24);

console.log("Difference:", days, "days");



//5. 
let array=[2,4,1,8,7]
let arr1=array[Math.floor(Math.random()*array.length)]
console.log(arr1);




