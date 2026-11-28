La pagina tiene sus estilos en Styles.css y la estructura en index.html.
La funcionalidad hecha en JavaScript se divide en varios archivos: carts.js, data.js, finalizar.js y script.js.
- Dentro de cart.js estan las funciones correspondientes al carrito: obtencion de elementos de localstorage, guardar la informacion del mismo, agregar y eliminar productos y otras que trabajan con el total que se muestra en pantalla, la cantidad de productos y el formateo del precio.
- En data.js se encuentran los productos que luego son cargados con las funciones de script.js para que se puedan ver los elementos correctamente.
- finalizar.js muestra los elementos en el carrito, quita productos y actualiza la lisa en el html y confirma la compra una vez que el usuario ingresa datos pertinentes.
- En CSS:
Se implementaron en CSS elementos con polygon() para crear elementos visuales del Nav.
Se toman imagenes a traves de URL para que se aprecien los productos en la pantalla y las clases se aplican con la informacion encontrada en data.js
Los botones tienen customizacion con hover y paleta de colores basadas en las paginas de Valve al igual que numerosos assets.
En el footer hay una customizacion del logo Lambda de Valve tomando patrones y aplicados a polygon()
