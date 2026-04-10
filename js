crear archivo index.html
crear carpeta javascript y archivo funcionalidades.js

index.html:
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript</title>
</head>
<body>
    <h1>JavaScript</h1>

    <script src="JavaScript/funcionalidades.js">
        //alert("Hola desde JavaScript")
    </script>

</body>
</html>

carpeta .js
alert ("Hola desde el archivo funcionalidades js")
//Comentario de una sola linea
/*Comentario 
en 
bloque */
/*¿Que es una variable? es una espacio de memoria donde se guarda datos 
y esos datos estan disponible mientras el programa lo necesite

Tipo de variables:
Enteros -> -infinito al +infinito 5, -9, 100, -100
Flotantes -> -infinito al +infinito 5.99, -53.99
String -> 'hola' '5'
Booleano -> true, false o 1, 0
Double -> 1.22
Array -> unidimensional y bidimensional(filasycolumnas)

Dentro de js existen 2 tipos de variables:
Locales -> let:Solo se les puede utilizar ene el bloque que fueron declaradas
Globales -> var: Se pueden utilizar en cualquier parte de mi programa*/

let a=3
let b=10
alert("La primera variable ingresada es " + a)
console.log("La segunda variable ingresada es " , b)

/*Operadores matemáticos
+ : suma
- : resta
* : multiplicacion
/ : division
% : modulo
*/
