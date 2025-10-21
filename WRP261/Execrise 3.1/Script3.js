for (let i = 1; i < 14; i++) {
    let row = ''
    for (let x = 1; x <= i; x++) {
        row += `-${i * x}-`
    } 
    console.log(row)
}