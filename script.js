let billText = prompt("اكتب إجمالي الفاتورة:");
let peopleText = prompt("اكتب عدد الأشخاص:");
let serviceText = prompt("اكتب نسبة الخدمة %:");

console.log("قبل التحويل:");
console.log(billText);
console.log(peopleText);
console.log(serviceText);

const bill = Number(billText);
const people = Number(peopleText);
const serviceRate = Number(serviceText);

console.log("بعد التحويل:");
console.log(bill);
console.log(people);
console.log(serviceRate);

const serviceAmount = bill * serviceRate / 100;
const grandTotal = bill + serviceAmount;
const perPerson = grandTotal / people;

document.write(`
  <div class="container">
    <h1>إجمالي الفاتورة: ${grandTotal}</h1>
    <hr>
    <p>مبلغ الخدمة: ${serviceAmount}</p>
    <p>نصيب كل شخص: ${perPerson}</p>
  </div>
`);