let products = [
  { name: "laptop", price: 900 },
  { name: "mouse", price: 25 },
  { name: "keyboard", price: 40 },
  { name: "monitor", price: 150 }
];

let list = document.getElementById("products");

let onsale = products.filter(p => p.price < 100);

if (onsale.length === 0) {
  list.innerHTML = "<li>no products are on sale.</li>";
} else {
  onsale.forEach(p => {
    let li = document.createElement("li");
    li.textContent = `${p.name} – $${p.price}`;
    list.appendChild(li);
  });
}