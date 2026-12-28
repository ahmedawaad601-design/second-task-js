let num = Number(prompt("اجمالى الفاتوره"))
let firstNumber = Number(prompt("عدد الاشخاص"))
let rate = Number(prompt("نسبة الخدمه"))
let discount = Number(prompt("نسبة الخصم"))


let serviceAmount = num * rate / 100
let grandTotal = num + serviceAmount
let perPerson = grandTotal / firstNumber
document.write(`<div class="container">
    <h1> الاجمالى هو ${grandTotal}</h1>
    <hr>
    <p> الخدمه هى ${serviceAmount} <br>
    نصيب الشخص هو ${perPerson}</p>
    <hr>
    <p>الخصم هو ${num * discount / 100}</p>
    <hr>
    <p>نصيب الشخص بعد الخصم هو ${num - num * discount / 100}</p>
    </div>`);

