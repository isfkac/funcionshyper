// ==========================
// CONTADOR DE VISITAS
// ==========================

let visitasPagina = localStorage.getItem("contadorVisitas");

if(visitasPagina === null){

  visitasPagina = 1;

}else{

  visitasPagina = parseInt(visitasPagina) + 1;

}

localStorage.setItem("contadorVisitas", visitasPagina);

document.getElementById("visitas").innerText = visitasPagina;


// ==========================
// MODO OSCURO
// ==========================

let botonModoOscuro =
document.getElementById("modoOscuro");

botonModoOscuro.addEventListener("click", function(){

  document.body.classList.toggle("dark");

});


// ==========================
// VARIABLE GLOBAL GRÁFICA
// ==========================

let grafica;


// ==========================
// FUNCIÓN MATEMÁTICA
// ==========================

function funcionMatematica(x, tipoFuncion){

  if(tipoFuncion === "sinh"){

    return (Math.exp(x) - Math.exp(-x)) / 2;

  }

  else if(tipoFuncion === "cosh"){

    return (Math.exp(x) + Math.exp(-x)) / 2;

  }

  else{

    return Math.tanh(x);

  }

}


// ==========================
// SIMULADOR DE RIEMANN
// ==========================

function calcularRiemann(){

  // ==========================
  // OBTENER DATOS
  // ==========================

  let tipoFuncion =
  document.getElementById("funcion").value;

  let limiteInferior =
  parseFloat(document.getElementById("a").value);

  let limiteSuperior =
  parseFloat(document.getElementById("b").value);

  let numeroRectangulos =
  parseInt(document.getElementById("n").value);


  // ==========================
  // VALIDACIONES
  // ==========================

  if(numeroRectangulos <= 0){

    alert("El número de rectángulos debe ser mayor a cero");

    return;

  }

  if(isNaN(limiteInferior) || isNaN(limiteSuperior)){

    alert("Ingresa límites válidos");

    return;

  }


  // ==========================
  // CALCULAR Δx
  // ==========================

  let deltaX =
  (limiteSuperior - limiteInferior) /
  numeroRectangulos;


  // ==========================
  // SUMA DE RIEMANN
  // ==========================

  let sumaRiemann = 0;


  // ==========================
  // PUNTOS DE LA FUNCIÓN
  // ==========================

  let puntosGrafica = [];


  for(let i = 0; i <= 200; i++){

    let x =
    limiteInferior +
    (limiteSuperior - limiteInferior) *
    (i / 200);

    let y =
    funcionMatematica(x, tipoFuncion);

    puntosGrafica.push({

      x:x,
      y:y

    });

  }


  // ==========================
  // RECTÁNGULOS DE RIEMANN
  // ==========================

  let rectangulos = [];


  for(let i = 0; i < numeroRectangulos; i++){

    let xi =
    limiteInferior + i * deltaX;

    let altura =
    funcionMatematica(xi, tipoFuncion);

    sumaRiemann += altura * deltaX;


    // ==========================
    // DATOS RECTÁNGULOS
    // ==========================

    rectangulos.push({

      x:xi,
      y:altura

    });

  }


  // ==========================
  // MOSTRAR RESULTADOS
  // ==========================

  document.getElementById("resultado").innerHTML = `

    <h3>Resultados Numéricos</h3>

    <p>
      Δx = ${deltaX.toFixed(4)}
    </p>

    <p>
      Área aproximada:
      ${sumaRiemann.toFixed(6)}
    </p>

  `;


  // ==========================
  // OBTENER CONTEXTO CANVAS
  // ==========================

  let contexto =
  document.getElementById("grafica")
  .getContext("2d");


  // ==========================
  // ELIMINAR GRÁFICA ANTERIOR
  // ==========================

  if(grafica){

    grafica.destroy();

  }


  // ==========================
  // CREAR GRÁFICA
  // ==========================

  grafica = new Chart(contexto, {

    type:"bar",

    data:{

      datasets:[

        // ==========================
        // RECTÁNGULOS
        // ==========================

        {

          type:"bar",

          label:"Rectángulos de Riemann",

          data:rectangulos,

          backgroundColor:"rgba(255,0,0,0.3)",

          borderColor:"red",

          borderWidth:1,

          barPercentage:1.0,

          categoryPercentage:1.0

        },


        // ==========================
        // CURVA DE LA FUNCIÓN
        // ==========================

        {

          type:"line",

          label:"Función matemática",

          data:puntosGrafica,

          borderColor:"blue",

          backgroundColor:"rgba(0,0,255,0.2)",

          fill:true,

          tension:0.3,

          borderWidth:3,

          pointRadius:0

        }

      ]

    },

    options:{

      responsive:true,

      animation:{

        duration:2000

      },

      plugins:{

        legend:{

          display:true

        }

      },

      scales:{

        x:{

          type:"linear",

          position:"bottom",

          title:{

            display:true,

            text:"x"

          }

        },

        y:{

          title:{

            display:true,

            text:"f(x)"

          }

        }

      }

    }

  });

}


// ==========================
// CUESTIONARIO
// ==========================

function respuestaCorrecta(){

  document.getElementById("mensajeQuiz")
  .innerHTML = `

    <p style="color:green;">
      ¡Correcto!
    </p>

  `;

}


function respuestaIncorrecta(){

  document.getElementById("mensajeQuiz")
  .innerHTML = `

    <p style="color:red;">
      Respuesta incorrecta
    </p>

  `;

}