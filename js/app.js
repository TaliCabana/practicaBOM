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

btnEjecutarSetTimeout.addEventListener('click', mostrarAlert)