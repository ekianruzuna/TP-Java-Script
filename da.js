//EJERCICIO 1
// var nombre = "ekian";
// let edad = 20;
// const pi = 3.14;

// console.log(nombre);
// console.log(edad);
// console.log(pi);

// console.log("Me llamo " + nombre + " tengo :" + edad + " y pi es: " + pi);


//EJERCICIO2
// let num = prompt("ingrese un numero: ");
// console.log(num);

// if((num / 2) % 0){
//     console.log("Es par");
// } else
// {
//     console.log("El numero es impar");
// }

// if(num > 100){
//     console.log("Numero Grande");
// }

// EJERCICIO 3
// let numero = prompt("Ingrese un nuemero para calcular su pontecia: ");
// let i = 0;
// const y = 2;

// while(i <= 9){
//     numero = numero ** y;
//     console.log(numero);
//     i++;
// }

// for(let j = 0; j < 10; j++){
//     numero = numero ** y;
//     console.log(numero);
// }

// //EJERCICIO 4
// let nombre = prompt("Ingrese su nombre: ");

// if (nombre.length != 0) {
//     console.log("Bienvenido, " + nombre.toLocaleUpperCase());
// }else{
//     console.log("Invitado");
// }

// EJERCICIO 5
// let arr = [];
// let arr2 = [];
// let arr3 = [];
// arr [0] = "Hace calor";
// arr [1] = "Usa protector";


// arr2 [0] = "Hace frio";
// arr2 [1] = "Sali con paraguas";

// arr3 [0] = "Hay posibilidad de lluvia";
// arr3 [1] = "Fuertes vientos al noroeste";

// let entrada = prompt("Como esta el clima hoy?");

// switch(entrada)
// {
//     case "sol":
//         for(let i = 0 ; i < arr.length ; i++)
//         {
//             console.log(arr[i]);
//         }
//         break;
//     case "lluvia":
//             for(let i = 0 ; i < arr2.length ; i++)
//         {
//             console.log(arr2[i]);
//         }
//         break;
//     case "nubes":
//             for(let i = 0 ; i < arr3.length ; i++)
//             {
//                 console.log(arr3[i]);
//             }
//         break;
//     default:
//         console.log("Pusiste cualquier cosa wachin");
//         break;
// }


//EJERCICIOS
// function resta (a, b){
//     if(a == undefined){
//         a = 0;
//     }

//     if(b == undefined){
//         b = 0;  
//     }

//     return a - b;
// }

// console.log(resta(5,2));


// const func = (c) => c * 3;
// console.log(func(3));


// function promedio (...numeros){
//     let num = 0;

//     for(let i = 0; i < numeros.length; i++){
//         num += numeros[i];
//     }

//     return num / numeros.length;
// }

// console.log(promedio(3,5,6,2,4,2));