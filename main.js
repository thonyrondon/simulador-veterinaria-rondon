// LA VETERINARIA
// IVA DEL 21%
//TARIFA BASE ES DE 30000 PESOS
//SI SON GATOS SE LES SUMA 5000 PESOS A SU CONSULTA
//SI SON PERROS SE LES SUMA 10000 PESOS A SU CONSULTA

alert("¡Bienvenido a la veterinaria San Lucas!");
let mascota;

do {
  mascota = prompt(
    "Ingrese que mascota se viene a atender (Por ejemplo gato o perro, no ingresar números) : "
  );
} while (!isNaN(mascota));

let nombre = prompt("¿Cuál es el nombre de la mascota? : ");
let membresia = prompt(
  "¿Su mascota cuenta con que membresia? (Existen tres membresias: bronze, silver y gold) : "
);

let tarifa_consul = 30000;
const porcen = [0.7, 0.8, 0.9];

function calcularCostoConsulta() {
  if (mascota === "gato") {
    if (membresia === "gold") {
      tarifa_consul = (tarifa_consul + 5000) * porcen[0];
      tarifa_consul = tarifa_consul * 0.21 + tarifa_consul;
    } else if (membresia === "silver") {
      tarifa_consul = (tarifa_consul + 5000) * porcen[1];
      tarifa_consul = tarifa_consul * 0.21 + tarifa_consul;
    } else {
      tarifa_consul = (tarifa_consul + 5000) * porcen[2];
      tarifa_consul = tarifa_consul * 0.21 + tarifa_consul;
    }
  } else if (mascota === "perro") {
    if (membresia === "gold") {
      console.log("entre a gold");
      tarifa_consul = (tarifa_consul + 10000) * porcen[0];
      tarifa_consul = tarifa_consul * 0.21 + tarifa_consul;
    } else if (membresia === "silver") {
      console.log("entre a silver");
      tarifa_consul = (tarifa_consul + 10000) * porcen[1];
      tarifa_consul = tarifa_consul * 0.21 + tarifa_consul;
    } else {
      console.log("bronze");
      tarifa_consul = (tarifa_consul + 10000) * porcen[2];
      tarifa_consul = tarifa_consul * 0.21 + tarifa_consul;
    }
  } else {
    console.log("Lo siento, por el momento solo atendemos perros y gatos");
  }

  return tarifa_consul;
}

let tarifa_final = calcularCostoConsulta();
console.log(
  `El monto total a pagar por la atención medica de ${nombre} es de ${tarifa_final} pesos`
);
