// Your JS here
const menu = [
  { name: "Pizza", price: 120 },
  { name: "Burger", price: 80 },
  { name: "Pasta", price: 100 }
];

function render() {
  const container = document.getElementById("menu");
  container.innerHTML = "";

  menu.forEach(item => {
    const card = document.createElement("div");
    card.className = "menu-item";
    card.textContent = `${item.name} - R${item.price}`;
    container.appendChild(card);
  });
}

// Call render on load
render();
