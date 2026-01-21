class Check{
    static bankName:string;
    accNo:number;

    display(){
    Check.bankName = "Bank of America";
    console.log(Check.bankName);
    }
}

var check = new Check();
//check.bankName; //Cannot access static variables with an object
Check.bankName = "BOA"; //STATIC Variables should be accessed by class name

check.display(); //accessing a static variable via an object

class Calculater{
    static sum(num1:number,num2:number):number{
        return num1+num2;
    }

    static sub(num1:number,num2:number):number{
        return num1-num2;
    }
}

console.log(Calculater.sum(10,20));
console.log(Calculater.sub(30,20));