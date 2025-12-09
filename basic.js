// username & password
const correctUsername = "Didi";
const correctPassword = "6654";

let username = prompt("Enter your username:");
let password = prompt("Enter your password:");

// Validate login with if/else
if (username === correctUsername && password === correctPassword) {
    alert("Login successful!");
} else if (username !== correctUsername) {
    alert("Incorrect username.");
} else {
    alert("Incorrect password.");
}
