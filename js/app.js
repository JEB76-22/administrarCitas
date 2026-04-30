
//1ro.  seleccionamos lo que el usuario escribe..
// Selectores
const pacienteInput = document.querySelector('#paciente');
const propietarioInput = document.querySelector('#propietario');
const emailInput = document.querySelector('#email');
const fechaInput = document.querySelector('#fecha');
const sintomasInput = document.querySelector('#sintomas');

const formulario = document.querySelector('#formulario-cita');
const formualarioInput = document.querySelector('#formulario-cita input[type="submit"]');

const contenedorCitas = document.querySelector('#citas');

// const btnEditar = document.querySelector('.btn-editar');
// btnEditar?.addEventListener('click', () =>{
//     alert("diste click en editar!!")
// })   (No sirve js no lo reconoce)


//4to.  Creamos los eventos de la funcion rellenar
pacienteInput.addEventListener('change', datosCita);
propietarioInput.addEventListener('change', datosCita);
emailInput.addEventListener('change', datosCita);
fechaInput.addEventListener('change', datosCita);
sintomasInput.addEventListener('change', datosCita);

formulario.addEventListener('submit', submitCita);

let editando = false;

//2do.  Vamos a crear un objeto el cuál se va e rellenar con lo que escriba el usuario..
//Objeto de cita:
const citaObj = {
    id: generarId(),
    paciente: "",
    propietario:"",
    email:"",
    fecha:"",
    sintomas:"",  
};

//6to. Creamos una clase alerta para mostrar notificaciones.
class Notificacion{
    //constructor tipo objeto
    constructor({texto,tipo}){
        this.texto = texto;
        this.tipo = tipo;

        this.mostrar();
    }

    mostrar(){
    // crear la notificacion
    const alerta = document.createElement('DIV');
    alerta.classList.add('text-center', 'w-full', 'p-3','text-white', 'my-5', 'alert','uppercase','font-bold', 'text-sm');


    //Eliminar alertas duplicadas: primero creo una clase propia!! (alert); no es de tailwind, despues la puedo eliminar.
    const alertaPrevia = document.querySelector('.alert');
    if (alertaPrevia) {
        alertaPrevia.remove();
    }
    //Otro metodo moderno, el encadenaineto previo
    // alertaPrevia?.remove();


    // si es de tipo error, agrega clase
    this.tipo === 'error' ? alerta.classList.add('bg-red-500') : alerta.classList.add('bg-green-500');


    // mensage de error
    alerta.textContent = this.texto;


    // Insertar en el DOM
    //Vamos hacia atras un elemnto, insertamos (alerta, despues de formulario)
    formulario.parentElement.insertBefore(alerta, formulario);


    //Quitar despues de 5 segundos
    setTimeout(() => {
        alerta.remove();
    }, 3000);
     
    }
}


//7mo. Si el fomulario es correcto, creamos la clase cita..
class AdminCitas{
    
    constructor(){
        this.citas = [];
    }

    agregar(cita){
        this.citas = [...this.citas, cita]; 
        //luego lo mostramos
        this.mostrar();
    }

    editar(citaActualizada){
        this.citas = this.citas.map(cita => cita.id === citaActualizada.id ? citaActualizada : cita);
        this.mostrar();
    }

    eliminar(id){
        this.citas = this.citas.filter(cita => cita.id !== id);
        this.mostrar();
    }

    mostrar(){
    //limpiar html
    while(contenedorCitas.firstChild){
        contenedorCitas.removeChild(contenedorCitas.firstChild);
    }

    // si hay citas
    if (this.citas.length === 0) {
        contenedorCitas.innerHTML = '<p class="text-xl mt-5 mb-10 text-center">No Hay Pacientes</p>';
        return
    }

    //Genaramos las citas
    this.citas.forEach(cita => {
    const divCita = document.createElement('div');
    divCita.classList.add('mx-5', 'my-10', 'bg-white', 'shadow-md', 'px-5', 'py-10' ,'rounded-xl', 'p-3');

    const paciente = document.createElement('p');
    paciente.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
    paciente.innerHTML = `<span class="font-bold uppercase">Paciente: </span> ${cita.paciente}`;

    const propietario = document.createElement('p');
    propietario.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
    propietario.innerHTML = `<span class="font-bold uppercase">Propietario: </span> ${cita.propietario}`;

    const email = document.createElement('p');
    email.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
    email.innerHTML = `<span class="font-bold uppercase">E-mail: </span> ${cita.email}`;

    const fecha = document.createElement('p');
    fecha.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
    fecha.innerHTML = `<span class="font-bold uppercase">Fecha: </span> ${cita.fecha}`;

    const sintomas = document.createElement('p');
    sintomas.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case')
    sintomas.innerHTML = `<span class="font-bold uppercase">Síntomas: </span> ${cita.sintomas}`;
    
    //9no.  Botones de eliminar y editar
    const btnEditar = document.createElement('button');
    btnEditar.classList.add('py-2', 'px-10', 'bg-indigo-600', 'hover:bg-indigo-700', 'text-white', 'font-bold', 'uppercase', 'rounded-lg', 'flex', 'items-center', 'gap-2', 'btn-editar');
    btnEditar.innerHTML = 'Editar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>';
    const clone = {... cita};
    btnEditar.onclick = () => cargarEdicion(clone);



    const btnEliminar = document.createElement('button');
    btnEliminar.classList.add('py-2', 'px-10', 'bg-red-600', 'hover:bg-red-700', 'text-white', 'font-bold', 'uppercase', 'rounded-lg', 'flex', 'items-center', 'gap-2');
    btnEliminar.innerHTML = 'Eliminar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
    btnEliminar.onclick = () => this.eliminar(cita.id);

    const contenedorBotones = document.createElement('DIV');
    contenedorBotones.classList.add('flex', 'justify-between', 'mt-10');

    contenedorBotones.appendChild(btnEditar);
    contenedorBotones.appendChild(btnEliminar);


    // Agregar al HTML
    divCita.appendChild(paciente);
    divCita.appendChild(propietario);
    divCita.appendChild(email);
    divCita.appendChild(fecha);
    divCita.appendChild(sintomas);
    divCita.appendChild(contenedorBotones);
    contenedorCitas.appendChild(divCita);
});    

}
}

//Funciones
//3ro.  Vamos a crear una funcion mas Dinamica, tome lo escrito en el formulario, mapee el objeto y rellene..
function datosCita(e){
    //esta tecnica funciona porque el (name) es igual al objeto.llave..
    citaObj[e.target.name] = e.target.value;
    
}

// Instanciamos
const citas = new AdminCitas();

//5to.  Escuchamos el evento submit, Validamos input del formualario
function submitCita(e){
    e.preventDefault();
    //Esta forma de validar esta bien, Veamos una forma moderna!!
    // const { paciente, propietario, email, fecha, sintomas } = citaObj;
    // if (paciente.trim() === "" || propietario.trim() === "" || email.trim() === "") {
    //     console.log('Todos los campos son obligatorio');
    //     return
    // }

    //Object.values devuelve los valores objeto de la derecha, some() comprueba que se cumpla al menos una condicion, quitamos los espacios en blanco y Si esta vacio.
    if (Object.values(citaObj).some(valor => valor.trim() === "")){
        //instanciamos el obj
        new Notificacion({
            texto: 'Todos los campos son obligatorio',
            tipo: 'error'
        })
        return
    }
    
    if (editando) {
        citas.editar({...citaObj});
        new Notificacion({
            texto: 'Gauardado Correctamente',
            tipo: 'exito'
        });

    }else{
        citas.agregar({...citaObj});//le pasamos una copia del objeto
        new Notificacion({
            texto: 'Paciente registrado',
            tipo: 'exito'
        });
    };

    
    formulario.reset();
    reiniciarObjetoCita();
    formualarioInput.value = "Registrar Paciente";
    editando = false; 
        
}

//8vo. reiniciamos el objeto
function reiniciarObjetoCita(){
//las llaves y valor del objeto estan vacios..
    // citaObj.id = generaId();
    // citaObj.paciente = "";
    // citaObj.propietario = "";
    // citaObj.email ="";
    // citaObj.fecha = "";
    // citaObj.sintomas = "";  

    //otra forma
    Object.assign(citaObj, {
    id: generarId(),
    paciente: "",
    propietario:"",
    email:"",
    fecha:"",
    sintomas:"", 
    })

}

//9no. generamos id único
function generarId(){
    return Math.random().toString(36).substring(2) + Date.now()
}

//10mo. funcion edicion
function cargarEdicion(cita){
    Object.assign(citaObj, cita);

    pacienteInput.value = cita.paciente
    propietarioInput.value = cita.propietario
    fechaInput.value = cita.fecha
    emailInput.value = cita.email 
    sintomasInput.value = cita.sintomas 

    editando = true;

    formualarioInput.value = "Guardar Cambios"; 
}

//Notas..
/*Object.assign() en JavaScript copia propiedades enumerables de uno o más objetos fuente a un objeto destino, devolviendo el objeto destino modificado. */

/*El método .on() en JavaScript, popularizado por jQuery, asocia controladores de eventos (como 'click' o 'keydown') a elementos del DOM, permitiendo interactividad. Es esencial para manejar eventos en elementos actuales y futuros */

/*onclick es un evento de JavaScript que se activa al hacer clic en un elemento HTML (botones, enlaces, imágenes). Permite ejecutar funciones JS directamente en la etiqueta HTML o asignando una función en el script. Es fundamental para crear interactividad, como alertas o cambios de contenido */

/*En JavaScript, un event handler (manejador de eventos) es una función que se ejecuta automáticamente cuando ocurre una acción específica en una página web, como un clic o el envío de un formulario ej .onclick*/
