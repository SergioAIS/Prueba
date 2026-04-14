const cardsContainer = document.getElementById("cards");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("search");
const toggleTheme = document.getElementById("toggleTheme");

let items = JSON.parse(localStorage.getItem("items")) || [
  { title: "Aprender JS", category: "Estudio" },
  { title: "Hacer ejercicio", category: "Salud" },
  { title: "Leer libro", category: "Ocio" }
];

function saveData() {
  localStorage.setItem("items", JSON.stringify(items));
}

function render(filter = "") {
  cardsContainer.innerHTML = "";
  items
    .filter(item =>
      item.title.toLowerCase().includes(filter.toLowerCase()) ||
      item.category.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <h3>${item.title}</h3>
        <p>${item.category}</p>
        <button onclick="deleteItem(${index})">Eliminar</button>
      `;
      cardsContainer.appendChild(div);
    });
}

function deleteItem(index) {
  items.splice(index, 1);
  saveData();
  render(searchInput.value);
}

addBtn.addEventListener("click", () => {
  const title = document.getElementById("title").value;
  const category = document.getElementById("category").value;

  if (title && category) {
    items.push({ title, category });
    saveData();
    render();
  }
});

searchInput.addEventListener("input", e => {
  render(e.target.value);
});

toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

render();
