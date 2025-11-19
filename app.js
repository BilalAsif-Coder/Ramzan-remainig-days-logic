let ramzan = new Date("17 feb 2026")
console.log("Date of 1st Ramzan",ramzan);
ramzan = ramzan.getTime()
let currentDate = new Date()
console.log("Current Date ",currentDate);

currentDate = currentDate.getTime()



let timeRamzan = ramzan - currentDate

let ramzanDays = Math.round (timeRamzan / (1000*60*60*24))
console.log("Days remainig in ramzan :",ramzanDays);


let ramzanMonth  = Math.round (timeRamzan / (1000*60*60*24*30))
console.log("Months remainig in ramzan :",ramzanMonth);


let ramzanWeek = Math.round(timeRamzan/ (1000*60*60*24*7))
console.log("Weeks remainig in ramzan :",ramzanWeek);







