let price = 19.5;
let cid = [
  ["PENNY", 1.01],
  ["NICKEL", 2.05],
  ["DIME", 3.1],
  ["QUARTER", 4.25],
  ["ONE", 90],
  ["FIVE", 55],
  ["TEN", 20],
  ["TWENTY", 60],
  ["ONE HUNDRED", 100],
];

const currencyUnit = {
  PENNY: 0.01,
  NICKEL: 0.05,
  DIME: 0.1,
  QUARTER: 0.25,
  ONE: 1,
  FIVE: 5,
  TEN: 10,
  TWENTY: 20,
  "ONE HUNDRED": 100,
};

const changeDue = document.getElementById("change-due");
const cash = document.getElementById("cash");
const btn = document.getElementById("purchase-btn");

btn.addEventListener("click", register);

function register() {
  const cashValue = Number(cash.value);
  if (cashValue < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }
  if (cashValue === price) {
    changeDue.textContent = "No change due - customer paid with exact cash";
    return;
  }

  let change = cashValue - price;
  let totalCid = cid.reduce((sum, arr) => sum + arr[1], 0);
  totalCid = Math.round(totalCid * 100) / 100;

  if (totalCid < change) {
    changeDue.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  let changeArr = [];
  let reversedCid = [...cid].reverse();

  for (let [unit, amount] of reversedCid) {
    let unitValue = currencyUnit[unit];
    let toReturn = 0;

    while (change >= unitValue && amount > 0) {
      change = Math.round((change - unitValue) * 100) / 100;
      amount = Math.round((amount - unitValue) * 100) / 100;
      toReturn = Math.round((toReturn + unitValue) * 100) / 100;
    }

    if (toReturn > 0) changeArr.push([unit, toReturn]);
  }

  if (change > 0) {
    changeDue.textContent = "Status: INSUFFICIENT_FUNDS";
    return;
  }

  if (totalCid === cashValue - price) {
    changeDue.textContent =
      "Status: CLOSED " +
      changeArr.map((arr) => `${arr[0]}: $${arr[1]}`).join(" ");
    return;
  }

  changeDue.textContent =
    "Status: OPEN " + changeArr.map((arr) => `${arr[0]}: $${arr[1]}`).join(" ");
}
