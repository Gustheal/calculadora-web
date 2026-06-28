// Seleciona os elementos da página

const valor1 = document.getElementById("valor1");

const valor2 = document.getElementById("valor2");

const operacao = document.getElementById("operacao");

const resultado = document.getElementById("resultado");




// Função responsável pelo cálculo

function calcular(){


    // Converte os valores para número

    let numero1 = Number(valor1.value);

    let numero2 = Number(valor2.value);



    // Verifica se os campos estão preenchidos

    if(valor1.value === "" || valor2.value === ""){


        resultado.textContent = 
        "Preencha os valores.";


        resultado.style.color = "red";


        return;

    }




    let resposta;




    // Escolhe a operação

    if(operacao.value === "soma"){


        resposta = numero1 + numero2;


    }


    else if(operacao.value === "subtracao"){


        resposta = numero1 - numero2;


    }


    else if(operacao.value === "multiplicacao"){


        resposta = numero1 * numero2;


    }


    else if(operacao.value === "divisao"){


        if(numero2 === 0){


            resultado.textContent =
            "Divisão por zero inválida.";


            resultado.style.color="red";


            return;

        }


        resposta = numero1 / numero2;


    }



    // Mostra apenas o resultado

    resultado.textContent = resposta;


    resultado.style.color="green";


}





// Função para limpar os campos

function limpar(){


    valor1.value = "";


    valor2.value = "";


    resultado.textContent = "";


}





// Função para trocar o tema

function trocarTema(){


    document.body.classList.toggle("escuro");


}