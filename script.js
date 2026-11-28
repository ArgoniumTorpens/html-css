const products = document.getElementById('products');
const featured = document.getElementById('featured');
//Carga los productos de data.js en la pagina. 
//Se verifica la ubicacion de los elementos en el array para cargarlos con estilos diferentes y mejorar la experiencia visual de la pagina.
function loadProducts(arr) {
    
    products.innerHTML="";
    featured.innerHTML="";
    let htmlproduct="";
    let htmlfeatured="";
    for(let i = 0; i<arr.length; i++){
        const element = arr[i];
        if(element.type == 1){
            if(i%2 ==0){
            htmlproduct+=`
            <div class="box right ${element.id}">
                    <img class="logo" src="${element.link}">
                    <button id="purchase${i}" class="buy" onclick="agregarProducto('${element.id}')">Purchase</button>
            </div>
            `;    
            }
            else{  
            htmlproduct+=`
            <div class="box left ${element.id}">
                    <img class="logo" src="${element.link}">
                    <button id="purchase${i}" class="buy" onclick="agregarProducto('${element.id}')">Purchase</button>
            </div>
            `;
            }
        }
        if(element.type == 2){
        htmlfeatured+=`
        <div class="box bgbox2 ${element.id}">
                <img class="logo2" src="${element.link}">
                <button id="purchasef${i}" class="btnVar" onclick="agregarProducto('${element.id}')">Purchase</button>
        </div>
        `;
    };
    
};
    products.innerHTML=htmlproduct;
    featured.innerHTML=htmlfeatured;
};
loadProducts(productos);
