let balance = 10000;

alert('salam! welcome to our bank 🏧 ');




    let options = [
`
     1 :Check Balance
     2 :Deposit Money
     3 :Withdraw Money
     4 :Transaction History
     5 :Exit`
     
];

let Transactions = [];

 function menu() {
    for(let i = 0 ; i < options.length ; i++) 
          console.log(i + 1 +  " " + options[i]);
          
 };
// menu();


let running = true;

while (running == true) {
    

    let userchoice = Number(prompt(`Select your option (1-5)

        ${options}
    `));
    

if (userchoice === 1 ) {
    alert('Your current balance is: ' + balance);
    
}
else if(userchoice === 2 ) {
   let deposit =  Number(prompt("Enter the amount you want to deposit:" ));
   Transactions.push({
         type: 'deposit  ',
         amount : deposit
   });
 
   balance = deposit + balance ; 
   alert ('Your updated balance is: ' + balance);

}
else if(userchoice === 3 ) {
     let Withdraw =  Number(prompt("Enter the amount you want to withdraw:"));
      Transactions.push({
              type: 'withdraw  ',
         amount :  Withdraw
      });
     
     balance = balance - Withdraw ; 
      alert ('Your updated balance is: ' + balance);
}

else if(userchoice === 4 ) {
    let history = "";

    for( let i = 0; i < Transactions.length ; i++) { 

       history +=  Transactions[i].type +  ':' 
       +  Transactions[i].amount  + '\n';

    }
    alert(history); }


else if(userchoice === 5 ) {
    alert('Exit')
    running = false;
}
else{
    alert('Invalid option! Please select 1-5');
};
};


