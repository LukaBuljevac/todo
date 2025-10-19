const input = document.getElementById("input");
const lista = document.getElementById("lista");
const addButton = document.getElementById("add");

function newElement() {
    const value = input.value.trim();
    if (value === "") {
        alert("Zadatak nije unesen!")
        return;
    }

    const li = document.createElement("li");
    li.className = "";
    li.textContent = value;

    li.addEventListener("click", function(e) {
        if (!e.target.classList.contains("close")) {
            li.classList.toggle("checked");
        }
    });

    const closeButton = document.createElement("span");
    closeButton.textContent = "❌";
    closeButton.className = "close";
    closeButton.style.marginLeft = "auto";
    closeButton.style.cursor = "pointer";
    closeButton.onclick = () => li.remove();

    li.appendChild(closeButton);
    lista.append(li);
    input.value = "";
}

addButton.addEventListener("click", newElement);

input.addEventListener("keypress", function(e) {
    if(e.key === "Enter") {
        newElement();
    }
});
