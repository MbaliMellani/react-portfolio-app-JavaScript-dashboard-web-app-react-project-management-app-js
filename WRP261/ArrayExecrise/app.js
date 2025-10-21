let items = [
    {name: 'Tie', price: 20 },
    {name: 'Bike', price: 300 },
    {name: 'TV', price: 40 },
    {name: 'Album', price: 15 },
    {name: 'Book', price: 62 },
    {name: 'Fone', price: 70 },
    {name: 'Keyboard', price: 80 },
]

let totalPrice = items.reduce((total, item) => total + item.price, 0);

document.write(`Total Price of all items: $` + totalPrice);
