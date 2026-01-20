class Check{
    private _bankName:string;
    public readonly custName:string = "hina";
    accNo:number;

    setBankName():void{
        this._bankName = "BOA";
    }

    getBankName():string{
        return this._bankName;
    }
}

//by default all are public even though we can explicitly mention
var check = new Check();
//check.bankName;//cannot access as its private
//check.custName = "john";//compiler error as its readonly
check.setBankName;
console.log(check.getBankName());
console.log("HELLO");