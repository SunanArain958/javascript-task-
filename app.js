// Task : 1
var input = prompt("Enter a single character:");
    var code = input.charCodeAt(0);

    if (code >= 48 && code <= 57) {
        document.write("It is a Number.");
    } 
    else if (code >= 65 && code <= 90) {
        document.write("It is an Uppercase Letter.") ;
    } 
    else if (code >= 97 && code <= 122) {
        document.write("It is a Lowercase Letter") ;
    } 
    else {
        document.write("It is neither number nor letter.") ;
    }

// Task : 2

var firstName = prompt("Enter your first name:");
    var lastName = prompt("Enter your last name:");

   var fullName = firstName + " " + lastName;

    document.write("Hello, " + fullName + "! Welcome."); 
     
// Task : 3

var model = prompt("Enter your favorite mobile phone model:");
    var length = model.length;

    document.write("Your favorite mobile model is: " + model + "<br>" +
        "Length of input: " + length);
        
 // Task : 4

 var word = prompt("Enter Country Name");
var index = word.indexOf("P");

document.write("The index of 'P' in " + word + " is: " + index);
             
