import { BoxSizes, createBoxes } from "./box";
const inputField = document.getElementById("amount");
const button = document.getElementById("generate");
const output = document.getElementsByTagName("output")[0];
//add event types to our event listeners
button.addEventListener("click", (e) => {
    buildBoxes();
});
inputField.addEventListener("keydown", (e) => {
    console.log(e.key);
    if (e.key === "Enter") {
        buildBoxes();
    }
});
let boxes = [];
function buildBoxes() {
    let boxAmount = Number(inputField.value);
    //input validation check
    if (!boxAmount || boxAmount < 0) {
        alert("Please enter a positive number");
        return;
    }
    //start box timer
    let i = 0;
    boxGen();
    function boxGen() {
        //LAG BETWEEN EACH BOX GENERATION
        setTimeout(() => {
            //create an array of the all the allowed enum types for the box sizes
            const boxSizesArray = Object.values(BoxSizes).filter(value => typeof value === "number" || value === BoxSizes.Bomb);
            //console.log(boxSizesArray);
            const boxSizesArrayLength = boxSizesArray.length;
            //randomly select one size from the box sizes array
            let randomNum = Math.floor(Math.random() * boxSizesArrayLength);
            let oneBoxSize = BoxSizes[randomNum];
            //check if one box size is a bomb
            if (oneBoxSize === BoxSizes.Bomb) {
                alert("bomb");
                return;
            }
            //create a box using the create box method
            let box = createBoxes({
                id: i,
                size: oneBoxSize
            });
            i++;
            //push our newly created box into global array
            boxes.push(box);
            //recursively call the loop if the counter is less than the box size generation
            if (i < boxAmount) {
                boxGen(); //generate the next box
            }
        }, 100);
    }
}
