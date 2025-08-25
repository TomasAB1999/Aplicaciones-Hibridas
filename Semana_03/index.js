const Product = require('./Product');
const model = new Product();

// Forma 1 de hacer Promesas
//  console.log('Inicio de la Promesa');
// model.getProducts().then(lista =>{
//     console.table(lista)
// })
// console.log('Fin de la Promesas');

// Forma 2 con Async Await
async function mostrar(){
    const lista = await model.getProducts();
    console.table(lista)
}
mostrar();
console.log('Fin de la Promesa')

async function buscar(id) {
    const product = await model.getProductById(id);
    console.log(product)
}
buscar('c0a87749-44d0-4b76-a83f-80cb7be53fa3')

// model.addProduct ( {
//     name: 'Teclado dos',
//     description: 'Teclado Mecánico',
//     price: 25000,
//     stock: 25
// });

// model.addProduct ( {
//     name: 'Mouse',
//     description: 'Mouse',
//     price: 15000,
//     stock: 20
// }); 
model.readJSON();