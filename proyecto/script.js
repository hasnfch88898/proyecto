document.addEventListener("DOMContentLoaded", () => {
    const productos = ["Polera Urbana","Chaqueta Cool","Gorra Street","Pantalón Casual"];
    const listaProductos = document.getElementById("lista-productos");
  
    productos.forEach(prod=>{
      const div = document.createElement("div");
      div.className = "col-md-3 mb-3";
      div.innerHTML = `<div class="card bg-dark text-white p-3">${prod}</div>`;
      listaProductos.appendChild(div);
    });
  });
  const text = document.querySelector(".glitch-sub");
const strText = text.textContent;
text.textContent = "";
let i = 0;
function typeWriter() {
  if (i < strText.length) {
    text.textContent += strText.charAt(i);
    i++;
    setTimeout(typeWriter, 50);
  }
}
typeWriter();
