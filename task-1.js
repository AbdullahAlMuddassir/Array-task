// . Declare an array
// Declare an array with 5 elements containing fruits
// console log the 3rd index element
// change the value of the 2nd index element to jambura
// // console log the final arra
const fruits=['Mango','Orange','Apple','Banana','lemon'];
console.log(fruits);
console.log(fruits[3]);
fruits[2]='Jambora';
console.log(fruits);
// 2. Add or remove elements
// Declare an array of 3 tourist destinations
// Add a new tourist destination to your tourist array
// Add two more to your array
// Remove the last tourist destination you have added
// display the final array as output
const tourist_destinations=['BandorBon','Teknaf','India'];
tourist_destinations.push('Pakistan','Nepal');
console.log(tourist_destinations);
tourist_destinations.pop();
tourist_destinations.unshift('Tailand');
console.log(tourist_destinations);
tourist_destinations.shift();
console.log(tourist_destinations);
// 3. Checking Array Membership with ‘includes’
// Instructions:

// Create an array of books containing different book.

// Use the includes method to check if the array contains a javascript book.

// Print a message to the console indicating whether the element is present in the array or not.

const book_list=['Hablo Book','React book','Dango Book','Java Script'];
const book_list1=['Hablo Book','React book','Dango Book','Java Script'];
const allBook=book_list.concat(book_list1);
console.log(allBook);
const javascriptBook=book_list.includes('Java Script');
if(javascriptBook){
    console.log("The element is present in the array");
}
else{
    console.log("The element is not present in the array");
}

// 4. Checking if it's an Array
// Instructions:

// Create different variables, each containing either an array or a non-array value.

// Now use isArray to check if each variable is an array.

// Print a message to the console indicating whether each variable is an array or not.
const family=['Family-1','Family-2'];
const age=30;
const name="Any Akter";
console.log(Array.isArray(family));
console.log(Array.isArray(age));
console.log(Array.isArray(name));
// ------------------------------------
const num=[10,20,30,40,50];
const find_num=num.includes(10);
const message=find_num ? "Find the number" : "Not Found selected number";
console.log(message);
