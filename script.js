let items = ["Khachapuri", "Satsivi", "Khinkali", "Fries", "Lobiani"];

const itemsList = document.getElementById("items-list");

function renderItems() {
  itemsList.innerHTML = "";

  items.forEach((item, index) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X";

    deleteButton.style.marginLeft = "10px";
    deleteButton.style.cursor = "pointer";
    deleteButton.style.color = "red";
    deleteButton.style.fontWeight = "bold";
    deleteButton.style.background = "none";
    deleteButton.style.border = "none";

    deleteButton.addEventListener("click", () => {
      deleteItem(index);
    });

    listItem.appendChild(deleteButton);
    itemsList.appendChild(listItem);
  });
}

function deleteItem(indexToDelete) {
  items.splice(indexToDelete, 1);
  renderItems();
}

document.addEventListener("DOMContentLoaded", renderItems);
