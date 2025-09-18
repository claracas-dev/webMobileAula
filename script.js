document.getElementById("form-veiculos").addEventListener("submit", function(event){

    event.preventDefault();

    const txtMarca = document.getElementById("marca");
    const txtModelo = document.getElementById("modelo");
    const txtAno = document.getElementById("ano");
    const listagemVeiculos = document.getElementById("listagem-veiculos");

    const marca = txtMarca.value;
    const modelo = txtModelo.value;
    const ano = txtAno.value;
    
    listagemVeiculos.appendChild(document.createElement("tr")).innerHTML = `
    <td>${marca}</td>
    <td>${modelo}</td>
    <td>${ano}</td>
    `
    txtMarca.value = '';
    txtModelo.value = '';
    txtAno.value = '';
    txtMarca.focus();
});
