const form = document.querySelector('#form');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    console.log('Evento prevenido')
    setResultado('Ola mundo!')
})

function setResultado(msg) {
    const resultado = document.querySelector('#resultado')
    resultado.innerHTML = `<p>${msg}</p>`;
}