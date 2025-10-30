let products = [
  { name: "laptop", price: 900, image: "pc.jfif" },
  { name: "mechanical keyboard", prix: 45, image: "KB.jfif" },
  { name: "wireless mouse", price: 25, image: "mouse.jfif" }
];

let catalogue = document.getElementById("catalogue");

products.forEach(p => {
  let card = document.createElement("div");
  card.className = "cart";
  card.innerHTML = `
    <img src="${p.image}" alt="${p.name}">
    <h3>${p.name}</h3>
    <p>Price : $${p.price}</p>
    <hr>
  `;
  catalogue.appendChild(card);
});