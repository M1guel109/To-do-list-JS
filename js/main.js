// Creamos las constantes globales para los elementos principales

const input = document.getElementById('to-do-input');
const addBtn = document.getElementById('add-btn');
const toDoList = document.getElementById('cont-to-do-list');
const completedList = document.getElementById('cont-completed-list');

// Creamos la funcion que nos permite crear una nueva tarea a partir del formulario
// Toda etiqueta que vamos a crear es a partir de la etiqueta pre-existente
function createToDoItem(textoItem) {
    // Creamos el nodo o elemento padre
    const item = document.createElement('div');
    item.classList.add('item-to-do');

    // Creamos el nodo hijo de el div y le agregamos type checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    // Creamos el siguiente nodo hijo parrafo, a este parrafo le asigno el valor del argumento de la funcion es decir lo que escriba el usuario en el campo
    const p = document.createElement('p');
    p.textContent = textoItem;

    // Creamos el ultimo nodo hijo, el boton de eliminar
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'x';

    //Ensamblamos dentro del nodo padre sus nodos hijos, es decir la estructura de la tarea
    item.appendChild(checkbox);
    item.appendChild(p);
    item.appendChild(deleteBtn);

    // Utilizamos el return para dar respuesta del elemento creado ya que lo usaremos mas adelante
    return item;
}

// Detectamos el click sobre el boton agregar con un evento de escucha o listener
// Para que a partir de este evento se agregue la tarea dentro del contenedor cont-to-do-list

addBtn.addEventListener('click', () => {
    const textoItem = input.value.trim();

    if (textoItem == "") {
        alert('No se puede crear una tarea vacia');
    } else {
        const newItem = createToDoItem(textoItem);

        toDoList.appendChild(newItem);

        eventsToItem(newItem);

        input.value = "";
    }
});

input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        const textoItem = input.value.trim();

        if (textoItem === "") {
            alert('No se puede crear una tarea vacía');
        } else {
            const newItem = createToDoItem(textoItem);
            toDoList.appendChild(newItem);
            eventsToItem(newItem);
            input.value = "";
        }
    }
});


// La siguiente funcion nos permitira agregar el funcionamiento principal sobre las tareas,es decir ,marcar la tarea como completada o en dado caso eliminarla
function eventsToItem(item) {
    // Utilizamos query selector para capturar el input y el button que estan dentro del item
    const checkbox = item.querySelector('input');
    const deleteBtn = item.querySelector('button');

    // Completar la tarea
    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            completedList.appendChild(item);

        } else {
            toDoList.appendChild(item);
        }
    });

    deleteBtn.addEventListener('click', () => {
        item.remove();
    });
}

const btnStyles = document.getElementById('change-styles');
btnStyles.addEventListener('click', () => {
    const linkCss = document.getElementById('enlace-estilos');

    if (linkCss.getAttribute('href') == 'css/style.css') {

        linkCss.setAttribute('href', 'css/style-noche.css');

        btnStyles.textContent = "Modo Dia";

    } else {
        linkCss.setAttribute('href', 'css/style.css');

        btnStyles.textContent = "Modo Noche";
    }

})