function addParagraph() {
    let container = document.getElementById('container')

    let newParagraph = document.createAttribute('p');
    newParagraph.textContent = 'My name is Mbali';

    

    if (container) {
        container.appendChild(newParagraph);

    } else {
        document.write("Not found!");
        
    }
}


