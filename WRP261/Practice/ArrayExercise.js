let items = [
    {name: 'Mbali', Price: 20},
    {name: 'Alex', Price: 250},
    {name: 'Babo', Price: 100},
    {name: 'John', Price: 16},
    {name: 'Khuselo', Price: 50},
    {name: 'Lesego', Price: 33},
]

let total = item.reduce((total,item)=> total + item.Price, 0)

document.write(`Total price of all items : ${total}` + total)