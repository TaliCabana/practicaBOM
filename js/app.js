// setTimeout ejecuta una funcion pasado cierto tiempo en ms
// function saludar(){
//     console.log('hola mundo')
// }

// setTimeout(saludar,3000)
// setTimeout(()=>{
//    console.log('hola mundo 2')
// }, 3000)

const mostrarAlert = ()=>{
   //mostrar un msj en consola que diga que comienzo a esperar
   console.log('comenzamos a contar')
   const alertInfo = document.querySelector('.alert-info')
   alertInfo.classList.add('d-none')
   //luego de 3000ms mostrar el alert
   setTimeout(()=>{ 
    alertInfo.textContent = 'Este mensaje aparecio luego de 3 segundos ⏰'
    alertInfo.classList.remove('d-none')
   }, 3000)
}

const btnEjecutarSetTimeout = document.querySelector('.btn-primary');
const btnIniciarContador = document.querySelector('.btn-success');
const btnDetenerContador = document.querySelector('.btn-danger');
const textContador = document.querySelector('.fw-bold')
let contador = 0;
let idInterval;
const fechaActual =  new Date()
console.log(fechaActual)

const opcionesFecha={
   weekday: "long", // 'long' (ej. "lunes"), 'short' (ej. "lun"), 'narrow' (ej. "L")
    year: "numeric", //'numeric' (ej. "2023"), '2-digit' (ej. "23")
    month: "long", // 'numeric' (ej. "1"), '2-digit' (ej. "01"), 'long' (ej. "enero"), 'short' (ej. "ene"), 'narrow' (ej. "E")
    day: "numeric", //'numeric' (ej. "3"), '2-digit' (ej. "03")
}

const fechaFormateada = fechaActual.toLocaleDateString(undefined, opcionesFecha)
console.log(fechaFormateada)


btnEjecutarSetTimeout.addEventListener('click', mostrarAlert)
btnIniciarContador.addEventListener('click', ()=>{
    //mostrar msj contador iniciado
    console.log('Iniciamos el contador')
    //mostrar el alert
    const alertWarning = document.querySelector('.alert-warning')
    alertWarning.classList.remove('d-none')
    //desactivar el boton iniciar contador
    btnIniciarContador.disabled = true
    //activar el boton detener contador
    btnDetenerContador.disabled = false
    //comenzar a trabajar el contador

    idInterval = setInterval( ()=>{
        contador++;
        textContador.textContent = contador
    }, 1000)

})

btnDetenerContador.addEventListener('click', ()=>{
    clearInterval(idInterval)
    //desactivar el boton detener
    //activar el iniciar contador
})