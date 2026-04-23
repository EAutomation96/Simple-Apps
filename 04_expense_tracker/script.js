document.addEventListener("DOMContentLoaded", () => {
  //************************** Variables
  const form = document.querySelector("#expense-form");
  const textInput = document.querySelector("#expense-name");
  const numberInput = document.querySelector("#expense-amount");
  const addExpenseBtn = document.querySelector("button");
  const expenseList = document.querySelector("#expense-list");
  const totalExpense = document.querySelector("#total-amount");

  let items = JSON.parse(localStorage.getItem("items")) || [];

  renderList();

  //************************** Functions

  function saveItems() {
    localStorage.setItem("items", JSON.stringify(items));
  }

  function addToList() {
    const text = textInput.value.trim();
    const number = parseFloat(numberInput.value);

    if (text && !isNaN(number) && number>0) {
      items.push({ id: Date.now(), itemName: text, itemCost: number });
      saveItems();
      renderList();
    }
    form.reset();
  }

  function removeFromList(id) {
    items = items.filter((i) => i.id !== id);
    saveItems();
    renderList();
  }

  function renderList() {
    expenseList.innerHTML = "";
    let total = 0;

    if (items.length > 0) {
      items.forEach((item) => {
        total += item.itemCost;

        const li = document.createElement("li");
        const button = document.createElement("button");

        li.innerText = `${item.itemName} - $${item.itemCost.toFixed(2)}`;
        button.innerText = "Delete";
        button.setAttribute("data-id", item.id);

        li.appendChild(button);
        expenseList.appendChild(li);
      });
      totalExpense.innerText = total.toFixed(2);
    } else {
      totalExpense.innerText = "0.00";
    }
  }

  //************************** Event listeners

  // Browser validates input for form submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    addToList();
  });

  expenseList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const id = parseInt(e.target.getAttribute("data-id"));
      removeFromList(id);
    }
  });
});
