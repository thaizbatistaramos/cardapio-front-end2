function filtrar(categoria){

let itens = document.querySelectorAll(".item");

itens.forEach(item => {

if(categoria === "todos"){
item.style.display = "block";
}

else if(item.classList.contains(categoria)){
item.style.display = "block";
}

else{
item.style.display = "none";
}

})

}