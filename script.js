var balance = 0;
var income = 0;
var expense = 0;

function addTransaction(){

var text = document.getElementById("text").value;
var amount = Number(document.getElementById("amount").value);

var list = document.getElementById("list");

var li = document.createElement("li");

li.innerHTML = text + " : ₹" + amount + 
" <button onclick='deleteTransaction(this,"+amount+")'>Delete</button>";

list.appendChild(li);

if(text.toLowerCase() === "salary"){
income = income + amount;
}
else{
expense = expense + amount;
}

updateBalance();

document.getElementById("text").value="";
document.getElementById("amount").value="";
}

function deleteTransaction(btn, amount){

var li = btn.parentElement;
var text = li.innerText.toLowerCase();

li.remove();

if(text.includes("salary")){
income = income - amount;
}
else{
expense = expense - amount;
}

updateBalance();
}

function updateBalance(){

balance = income - expense;

document.getElementById("balance").innerText = "₹" + balance;
document.getElementById("income").innerText = "₹" + income;
document.getElementById("expense").innerText = "₹" + expense;

}