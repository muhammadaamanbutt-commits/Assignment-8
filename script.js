// ...................Task 1..........................

// var num1 = prompt(`Enter first number:`)
// var num2 = prompt(`Enter second number:`)

// if (num1 > num2) {
//   console.log(num1 + ` is the maximum.`)
// } else {
//   console.log(num2 + ` is the maximum.`)
// }

// ....................................................

// ...................Task 2..........................

// var num1 = prompt(`Enter first number:`)
// var num2 = prompt(`Enter second number:`)
// var num3 = prompt(`Enter second number:`)

// if (num1 >= num2 && num1 >= num3) {
//   console.log(num1 + ` is the maximum.`)
// } else if (num2 >= num1 && num2 >= num3) {
//   console.log(num2 + ` is the maximum.`)
// } else {
//   console.log(num3 + ` is the maximum.`)
// }

// ....................................................

// ...................Task 3..........................

// var num = prompt(`Enter a number:`)

// if (num > 0) {
//   console.log(`The number is positive.`)
// } else if (num < 0) {
//   console.log(`The number is negative.`)
// } else {
//   console.log(`The number is zero.`)
// }

// ....................................................

// ...................Task 4..........................

// var num = prompt(`Enter a number:`)

// if (num/5==0 && num/11==0){
//     console.log(`The number is divisible by 5 and 11`)
// } else {
//   console.log(`The number is not divisible by 5 and 11`)
// }

// ....................................................

// ...................Task 5..........................

// var num = prompt(`Enter a number:`)

// if (num % 2 === 0) {
//   console.log(`The number is even`)
// } else {
//   console.log(`The number is odd`)
// }

// ....................................................

// ...................Task 6..........................

// var year = prompt(`Enter a Year:`)

// if (year % 4 === 0 && year % 100 !== 0 || year % 400 === 0) {
//   console.log(year + ` is a leap year.`)
// } else {
//   console.log(year + ` is not a leap year.`)
// }


// ....................................................

// ...................Task 7..........................

// var character = prompt(`Enter a character:`)
// var vowel

// switch (character) {
//   case 'a':
//   case 'A':
//   case 'e':
//   case 'E':
//   case 'i':
//   case 'I':
//   case 'o':
//   case 'O':
//   case 'u':
//   case 'U':
//     vowel = `This character is a vowel`
//     break
//   default:
//     vowel = `This character is not a vowel`
// }

// console.log(vowel)

// ....................................................

// ...................Task 8..........................

// var character = `3`

// if (character >= 'a' && character <= 'z' || character >= 'A' && character <= 'Z') {
//   console.log(`This is an alphabet`)
// } else if (character >= '0' && character <= '9') {
//   console.log(`This is a digit`)
// } else {
//   console.log(`This is a special character`)
// }


// ....................................................

// ...................Task 9..........................

// var char = prompt(`Enter an alphabet:`)

// if (char >= 'a' && char <= 'z') {
//   console.log(`The alphabet is lowercase.`)
// } else if (char >= 'A' && char <= 'Z') {
//   console.log(`The alphabet is uppercase.`)
// } else {
//   console.log(`This is not an alphabet.`)
// }

// ....................................................

// ...................Task 10..........................

// var weekNumber = prompt(`Enter an alphabet:`)
// var weekDay

// switch (weekNumber) {
//   case `1`:
//     weekDay = `Monday`
//     break
//   case `2`:
//     weekDay = `Tuesday`
//     break
//   case `3`:
//     weekDay = `Wednesday`
//     break
//   case `4`:
//     weekDay = `Thursday`
//     break
//   case `5`:
//     weekDay = `Friday`
//     break
//   case `6`:
//     weekDay = `Saturday`
//     break
//   case `7`:
//     weekDay = `Sunday`
//     break
//   default:
//     weekDay = `Invalid week number`
// }

// console.log(weekDay)

// ....................................................

// ...................Task 11..........................

// var monthNumber = prompt(`Enter an alphabet:`)
// var monthDay

// switch (monthNumber) {
//   case `1`:
//     monthDay = `31 days`
//     break
//   case `2`:
//     monthDay = `28 days`
//     break
//   case `3`:
//     monthDay = `31 days`
//     break
//   case `4`:
//     monthDay = `30 days`
//     break
//   case `5`:
//     monthDay = `31 days`
//     break
//   case `6`:
//     monthDay = `30 days`
//     break
//   case `7`:
//     monthDay = `31 days`
//     break
//   case `8`:
//     monthDay = `31 days`
//     break
//   case `9`:
//     monthDay = `30 days`
//     break
//   case `10`:
//     monthDay = `31 days`
//     break
//   case `11`:
//     monthDay = `30 days`
//     break
//   case `12`:
//     monthDay = `31 days`
//     break
//   default:
//     monthDay = `Invalid month number`
// }

// console.log(monthDay)

// ....................................................

// ...................Task 12..........................

// var amount = `20`
// var notes

// if(amount >= 500) {
//     notes = amount / 500
//     console.log(`500: ${notes}`)
// } else if(amount >= 100) {
//     notes = amount / 100
//     console.log(`100: ${notes}`)
// } else if(amount >= 50) {
//     notes = amount / 50  
//     console.log(`50: ${notes}`)
// } else if(amount >= 20) {
//     notes = amount / 20   
//     console.log(`20: ${notes}`)
// } else if(amount >= 10) {
//     notes = amount / 10   
//     console.log(`10: ${notes}`)
// } else {
//     console.log(`Invalid amount`)
// }


// ....................................................

// ...................Task 13..........................

// var angle1 = prompt(`Enter first angle:`)
// var angle2 = prompt(`Enter second angle:`)
// var angle3 = prompt(`Enter third angle:`)

// var sum = angle1 + angle2 + angle3

// if (sum === 180 && angle1 > 0 && angle2 > 0 && angle3 > 0) {
//   console.log(`The triangle is valid.`)
// } else {
//   console.log(`The triangle is not valid.`)
// }

// ....................................................

// ...................Task 14..........................

// var side1 = prompt(`Enter first side:`)
// var side2 = prompt(`Enter second side:`)
// var side3 = prompt(`Enter third side:`)

// if ((side1 + side2 > side3) && (side1 + side3 > side2) && (side2 + side3 > side1)) {
//   console.log(`The triangle is valid.`)
// } else {
//   console.log(`The triangle is not valid.`)
// }

// ....................................................

// ...................Task 15..........................

// var side1 = prompt(`Enter first side:`)
// var side2 = prompt(`Enter second side:`)
// var side3 = prompt(`Enter third side:`)

// if (side1 === side2 && side2 === side3) {
//   console.log(`Equilateral triangle.`)
// } else if (side1 === side2 || side1 === side3 || side2 === side3) {
//   console.log(`Isosceles triangle.`)
// } else {
//   console.log(`Scalene triangle.`)
// }

// ....................................................

// ...................Task 16..........................

// var a = prompt(`Enter coefficient a:`)
// var b = prompt(`Enter coefficient b:`)
// var c = prompt(`Enter coefficient c:`)

// var discriminant = b * b - 4 * a * c

// if (discriminant > 0) {
//   var root1 = (-b + Math.sqrt(discriminant)) / (2 * a)
//   var root2 = (-b - Math.sqrt(discriminant)) / (2 * a)
//   console.log(`Two distinct real roots: ${root1} and ${root2}`)
// } else if (discriminant === 0) {
//   var root1 = -b / (2 * a)
//   console.log(`One real root: ${root1}`)
// } else {
//   console.log(`The roots are complex (not real).`)
// }

// ....................................................

// ...................Task 17..........................

// var costPrice = prompt(`Enter the cost price:`)
// var sellingPrice = prompt(`Enter the selling price:`)

// if (sellingPrice > costPrice) {
//   var profit = sellingPrice - costPrice
//   console.log(`Profit of ${profit}`)
// } else if (costPrice > sellingPrice) {
//   var loss = costPrice - sellingPrice
//   console.log(`Loss of ${loss}`)
// } else {
//   console.log(`No profit, no loss.`)
// }

// ....................................................

// ...................Task 18..........................

// var physics = prompt(`Enter Physics marks:`)
// var chemistry = prompt(`Enter Chemistry marks:`)
// var biology = prompt(`Enter Biology marks:`)
// var math = prompt(`Enter Mathematics marks:`)
// var computer = prompt(`Enter Computer marks:`)

// var total = physics + chemistry + biology + math + computer
// var percentage = (total / 500) * 100

// console.log(`Percentage: ${percentage}%`)

// if (percentage >= 90) {
//   console.log(`Grade A`)
// } else if (percentage >= 80) {
//   console.log(`Grade B`)
// } else if (percentage >= 70) {
//   console.log(`Grade C`)
// } else if (percentage >= 60) {
//   console.log(`Grade D`)
// } else if (percentage >= 40) {
//   console.log(`Grade E`)
// } else {
//   console.log(`Grade F`)
// }

// ....................................................

// ...................Task 19..........................

// var basicSalary = prompt(`Enter basic salary:`)
// var grossSalary, hra, da

// if (basicSalary <= 10000) {
//   hra = basicSalary * 0.20
//   da = basicSalary * 0.80
// } else if (basicSalary <= 20000) {
//   hra = basicSalary * 0.25
//   da = basicSalary * 0.90
// } else {
//   hra = basicSalary * 0.30
//   da = basicSalary * 0.95
// }

// grossSalary = basicSalary + hra + da
// console.log(`The gross salary is: ${grossSalary}`)

// ....................................................

// ...................Task 20..........................

// var units = prompt(`Enter total electricity units consumed:`)
// var bill = 0

// if (units <= 50) {
//   bill = units * 0.50
// } else if (units <= 150) {
//   bill = 50 * 0.50 
//   bill += (units - 50) * 0.75 
// } else if (units <= 250) {
//   bill = 50 * 0.50
//   bill += 100 * 0.75
//   bill += (units - 150) * 1.20
// } else {
//   bill = 50 * 0.50
//   bill += 100 * 0.75
//   bill += 100 * 1.20
//   bill += (units - 250) * 1.50
// }

// var surcharge = bill * 0.20
// var totalBill = bill + surcharge

// console.log(`Total electricity bill is: Rs. ${totalBill}`)

// ....................................................

