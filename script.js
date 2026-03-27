const container = document.querySelector("#container");

const redP = document.createElement("p");

redP.textContent = "Hey I am red";
redP.style.color = "red";

container.appendChild(redP);

const bleuH3 = document.createElement("h3");
bleuH3.textContent = "I am blue h3";
bleuH3.style.color = "blue";
container.appendChild(bleuH3);

const pinkDiv = document.createElement("div");
pinkDiv.style.border = "1px solid black";
pinkDiv.style.backgroundColor = "pink";

const h1 = document.createElement("h1");
h1.textContent = "I'm in a div";

const p = document.createElement("p");
p.textContent = "ME TOO!";

pinkDiv.appendChild(h1);
pinkDiv.appendChild(p);

container.appendChild(pinkDiv);

// Método 3 - addEventListener (el preferido)
const btn1 = document.querySelector("#btn1");
btn1.addEventListener("click", () => {
  alert("Hello World");
});

const btn2 = document.querySelector("#btn2");
btn2.addEventListener("click", () => {
  btn2.style.background = "blue";
});

const btn3 = document.querySelector("#btn3");
btn3.addEventListener("click", () => {
  btn3.textContent = "Clicked!";
});