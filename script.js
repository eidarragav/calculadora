var resultado

function calculadora(){
    let operacion = document.getElementById("operacion").value
    var num1 = parseFloat(document.getElementById("num1").value)
    var num2 = parseFloat(document.getElementById("num2").value)
    let msj = document.getElementById("answer")
    var usarRes = document.getElementById("usarRes")

    if (operacion == 1){
        resultado = num1 + num2
        msj.textContent = "El resultado de la suma es: " + resultado
    }
    else if(operacion == 2){
        resultado = num1 - num2
        msj.textContent = "El resultado de la resta es: " + resultado
    }
    else if(operacion == 3){
        resultado = num1 * num2
        msj.textContent = "El resultado de la multiplicacion es: " + resultado 
    }
    else{
        if(num2 == 0){
            msj.textContent = "Ingreso denomidaor 0, ingrese uno valido"
        }
        else{
            resultado = num1 / num2
            msj.textContent = "El resultado de la division es: " + resultado 
        }
    }

    usarRes.innerHTML = '<button class="btn btn-success mb-3" onclick = "usarRespuesta()"> Usar el resltado</button>'
    document.getElementById("operacion").selectedIndex = 0
    
}

function reiniciar(){
    document.getElementById("num1").value = 0
    document.getElementById("num2").value = 0
}

function usarRespuesta(){
    console.log(2)
    num1.value = resultado
    num2.value = 0
    document.getElementById("usarRes").innerHTML = ""
}
