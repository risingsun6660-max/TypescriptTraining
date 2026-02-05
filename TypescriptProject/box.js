export var BoxSizes;
(function (BoxSizes) {
    BoxSizes[BoxSizes["Small"] = 40] = "Small";
    BoxSizes[BoxSizes["Medium"] = 80] = "Medium";
    BoxSizes[BoxSizes["Large"] = 120] = "Large";
    BoxSizes["Bomb"] = "Bomb";
})(BoxSizes || (BoxSizes = {}));
export function createBoxes(boxInfo) {
    const id = boxInfo.id;
    const size = boxInfo.size;
    //create box element in HTML
    let element = document.createElement("div");
    //element.classList.add("box");
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.style.backgroundColor = getRandomColor();
    element.setAttribute('id', `box-${id}`);
    element.style.display = "inline-block";
    //append our div to DOM
    document.querySelector(".wrapper")?.appendChild(element);
    function getRandomColor() {
        let red = Math.floor(Math.random() * 255);
        let green = Math.floor(Math.random() * 255);
        let blue = Math.floor(Math.random() * 255);
        return `rgb(${red},${green},${blue})`;
    }
    function setColor(color) {
        element.style.backgroundColor = color;
    }
    return {
        id,
        element,
        setColor
    };
}
