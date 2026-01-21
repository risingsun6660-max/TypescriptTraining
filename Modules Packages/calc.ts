function add(num1:number,num2:number){
    return num1+num2;
}

function sub(num1:number,num2:number){
    return num1-num2;
}

export{add,sub};

//export keyword also can be used to the above function directly
export function multiply(num1:number,num2:number){
    return num1*num2;
}

//default export
export default function mod(num1:number,num2:number){
    return num1%num2;
}