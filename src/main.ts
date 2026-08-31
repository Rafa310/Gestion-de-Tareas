// Importar CSS global
import './style.css';

// Importar CSS de componentes
import './styles/lista_tareas.css';
import './styles/create_tarea.css';
import './styles/tarjetas.css';

// Importar componentes
import { mostrarListaTareas } from './components/ListaTareas';
import { mostrarCrearTarea } from './components/CrearTarea';
import { mostrarEditarTarea } from './components/EditarTarea';
import { mostrarModalSalida } from './components/Tarjetas';

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    mostrarListaTareas();
});

// Exponer funciones globales para que los botones en el HTML funcionen
declare global {
    interface Window {
        mostrarListaTareas: () => void;
        mostrarCrearTarea: () => void;
        mostrarEditarTarea: (id: string) => void;
        mostrarModalSalida: () => void;
    }
}

window.mostrarListaTareas = mostrarListaTareas;
window.mostrarCrearTarea = mostrarCrearTarea;
window.mostrarEditarTarea = mostrarEditarTarea;
window.mostrarModalSalida = mostrarModalSalida;