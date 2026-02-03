var inputField = document.getElementById("amount");
var button = document.getElementById("generate");
var output = document.getElementsByTagName("output")[0];
//add event types to our event listeners
button.addEventListener("click", function (e) {
    console.log(e.button);
});
inputField.addEventListener("keydown", function (e) {
    console.log(e.key);
});
