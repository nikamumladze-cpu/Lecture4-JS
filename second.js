const products = [
  { name: "Laptop", price: 2500 },
  { name: "Mouse", price: 50 },
  { name: "Keyboard", price: 150 },
  { name: "Monitor", price: 900 },
];

document.addEventListener("DOMContentLoaded", () => {
  const productsContainer = document.getElementById("products");

  if (productsContainer) {
    productsContainer.style.display = "flex";
    productsContainer.style.flexDirection = "column";
    productsContainer.style.gap = "10px";

    const productCards = products.map((product) => {
      const cardDiv = document.createElement("div");

      cardDiv.style.border = "1px solid #ccc";
      cardDiv.style.padding = "15px";
      cardDiv.style.marginBottom = "0";
      cardDiv.style.borderRadius = "8px";
      cardDiv.style.boxShadow = "2px 2px 5px rgba(0, 0, 0, 0.1)";
      cardDiv.style.backgroundColor = "#f9f9f9";
      cardDiv.style.maxWidth = "300px";

      const nameHeader = document.createElement("h3");
      nameHeader.textContent = product.name;
      nameHeader.style.color = "#333";
      nameHeader.style.margin = "0 0 5px 0";

      const priceParagraph = document.createElement("p");
      priceParagraph.textContent = `Price: $ ${product.price}`;
      priceParagraph.style.color = "#007bff";
      priceParagraph.style.fontWeight = "bold";
      priceParagraph.style.margin = "0";

      cardDiv.appendChild(nameHeader);
      cardDiv.appendChild(priceParagraph);

      return cardDiv;
    });

    productCards.forEach((card) => {
      productsContainer.appendChild(card);
    });
  }
});
