export enum BoxSizes {
    Small = 40,
    Medium = 80,
    Large =120,
    Bomb = "Bomb"
}

interface BoxStructure<T>{
    id:number;
    size:T
}

interface PublicBoxProperties{
    id:number;
    element:HTMLDivElement;
    setColor:(color:string) => void
}

export function createBoxes<T>(boxInfo:BoxStructure<T>):PublicBoxProperties{
    const id = boxInfo.id
    const size = boxInfo.size
    //create box element in HTML
    let element = document.createElement("div");
    //element.classList.add("box");
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
    element.style.backgroundColor = getRandomColor();
    element.setAttribute('id',`box-${id}`);
    element.style.display = "inline-block";
    //append our div to DOM
    document.querySelector(".wrapper")?.appendChild(element);


    function getRandomColor():string{
        let red:number = Math.floor(Math.random()*255);
        let green:number = Math.floor(Math.random()*255);
        let blue:number = Math.floor(Math.random()*255);
        return `rgb(${red},${green},${blue})`;    
    }

    function setColor(color:string):void{
        element.style.backgroundColor = color;
    }

    return{
        id,
        element,
        setColor
    }
}