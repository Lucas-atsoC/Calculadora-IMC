function calcularImc(){

    //entrada de dados
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;
    
    //Processamento
    let calculoImc = Number(peso) / Number((altura * altura));
    let valorImc = calculoImc.toFixed(2);

    //saída
    document.getElementById("imc").textContent = "Resultado do IMC: " + valorImc;

    if (valorImc <= 18.5 ){
        document.getElementsById("classificacao").textContent = "Abaixo do peso.";
    }

    if (valorImc >= 25 ){
        document.getElementById("classificacao").textContent = "Sobrepeso.";
    }

    else{
        document.getElementById("classificacao").textContent ="Peso normal." ;
    }
}