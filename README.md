 ## ¿Qué hace este código?
1. `inventarioLibros` es un arreglo de objetos donde cada libro guarda su título, autor y disponibilidad.

2. Con `push` agregué un libro nuevo al final del inventario: antes ocupaba las posiciones 0 a 2 y ahora va de 0 a 3.

3. Con `filter` recorrí el inventario y creé un arreglo nuevo, `librosDisponibles`, solo con los libros que tienen `disponible: true`. El libro de Alba Cardalda no aparece porque está en `false`, y el inventario original no se modifica.

4. Con desestructuración descompuse el primer libro disponible para sacar su `titulo` y `autor` en variables, y con ellas imprimí un mensaje de recomendación.

## ¿Qué es la manipulación del DOM?
El DOM (Document Object Model) es un árbol de objetos que el navegador construye al leer el HTML. Manipular el DOM es usar JavaScript para leer o cambiar ese árbol, por ejemplo cambiar un texto, agregar un elemento o esconder un botón, y la página se actualiza sin tener que recargarla.

## Métodos para capturar datos en el DOM
Para capturar datos primero se busca el elemento y luego se lee su contenido:
- `document.getElementById("id")`: busca un elemento por su id.
- `document.querySelector("selector")`: busca el primer elemento que coincida con un selector CSS (`#id`, `.clase`, `etiqueta`).
- `document.querySelectorAll("selector")`: busca todos los elementos que coincidan.
- `.value`: lee lo que el usuario escribió en un input.

Ejemplo: `const busqueda = document.querySelector("#buscador").value;`

## Cómo insertar datos con el DOM
Para mostrar información nueva en la página se siguen 3 pasos:
1. `document.createElement("li")`: crea un elemento nuevo.
2. `.textContent = "texto"`: le pone el texto (también existe `.innerHTML`, que permite insertar HTML).
3. `contenedor.appendChild(elemento)`: lo mete dentro de un elemento que ya existe en la página.