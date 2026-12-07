console.log("Panier prêt!");

const cart = [
  { name: "T-shirt", price: 20, quantity: 2 },
  { name: "Casquette", price: 15, quantity: 1 },
  { name: "Sweat", price: 45, quantity: 1 },
];

console.log(cart.length);

const formatPrice = (price) => `${price}€`;

function getLineTotalItem (item) {
    return item.price * item.quantity;
}
cart.forEach ((cart) => {
    console.log(getLineTotalItem (cart));
});

function printCart (items) { 
    items.forEach ((items) => {
        console.log(`- ${items.name} x ${items.quantity}: ${formatPrice(items.price)}`);
        
    })
}
printCart (cart);


