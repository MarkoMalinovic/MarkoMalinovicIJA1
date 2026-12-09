let forma = document.querySelector("form");
let dugme =
document.querySelector("button");
let textarea =
document.querySelector("textarea");
let timovi = ["Alpha", "Bravo", "Snajperi",
"Wolves"];
function proveraPoruke(poruka,
minimumKaraktera) {
if (poruka.length < minimumKaraktera) {
return false;
} else {
return true;
}
}
function prikaziTimove() {
let tekst = "";
for (let i = 0; i < timovi.length; i++) {
tekst += timovi[i] + " ";
}
return tekst;
}
dugme.addEventListener("click",
function(event) {
let poruka = textarea.value;
if (proveraPoruke(poruka, 10) == false) {
event.preventDefault();
alert("Poruka mora imati minimum 10
karaktera");
} else {
alert("Uspešno ste poslali prijavu!");

}
});
textarea.addEventListener("mouseover",
function() {
textarea.style.backgroundColor = "lightgray";
});
textarea.addEventListener("mouseout",
function() {
textarea.style.backgroundColor = "white";
});
console.log(prikaziTimove());
let novaLista = document.createElement("p");
novaLista.innerHTML = "Registrovani timovi: " +
timovi.join(", ");
document.body.appendChild(novaLista);