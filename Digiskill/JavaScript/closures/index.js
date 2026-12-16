// when outer function variables are accessible in inner function than it is called lexical scope and closure


let name = ()=>{
    names="Ali";
    function PrintName()
    {
        console.log(names);
    }
    return PrintName;
}

// it returns a function and we save it in a print we can call by using print()
let print = name();
print();


// Real Life example
let createBankAccount = ()=>{
    let balance = 1000;
    return {
           checkBalance: function()
    {
        console.log(balance);
    },
     deposit: function(amount){
            return balance += amount;
        }
    };
}

let bank = createBankAccount();
bank.checkBalance();
console.log("Amount",bank.deposit(500));
