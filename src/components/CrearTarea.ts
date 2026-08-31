import type { Tarea } from '../types/tarea';
import { mostrarListaTareas, guardarTareas, cargarTareas } from './ListaTareas';

export function mostrarCrearTarea(): void {
    const app = document.getElementById('app');
    if (!app) return;

    const html = `
        <div class="crear-container">
            <h2>📝 Crear Nueva Tarea</h2>
            <form id="formCrearTarea">
                <div class="campo">
                    <label for="titulo">Título *</label>
                    <input type="text" id="titulo" required placeholder="Ej: Estudiar TypeScript" />
                </div>
                <div class="campo">
                    <label for="descripcion">Descripción</label>
                    <textarea id="descripcion" placeholder="Detalles de la tarea..."></textarea>
                </div>
                <div class="campo">
                    <label for="categoria">Categoría</label>
                    <select id="categoria">
                        <option value="Trabajo">💼 Trabajo</option>
                        <option value="Personal" selected>🧑‍💻 Personal</option>
                        <option value="Estudio">📚 Estudio</option>
                        <option value="Hogar">🏠 Hogar</option>
                        <option value="Otro">📌 Otro</option>
                    </select>
                </div>
                <div class="campo">
                    <label for="prioridad">Prioridad</label>
                    <select id="prioridad">
                        <option value="baja">🟢 Baja</option>
                        <option value="media" selected>🟡 Media</option>
                        <option value="alta">🔴 Alta</option>
                    </select>
                </div>
                <div class="campo">
                    <label for="fechaEntrega">Fecha de Entrega</label>
                    <input type="date" id="fechaEntrega" />
                </div>
                <div class="botones-form">
                    <button type="submit" class="btn btn-primary">✅ Guardar Tarea</button>
                    <button type="button" class="btn btn-secondary" onclick="mostrarListaTareas()">❌ Cancelar</button>
                </div>
            </form>
        </div>
    `;

    app.innerHTML = html;

    // Evento para enviar el formulario
    const form = document.getElementById('formCrearTarea');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        guardarNuevaTarea();
    });

    // Detectar intento de salir (evento beforeunload)
    window.addEventListener('beforeunload', mostrarAlertaSalida);
}

function guardarNuevaTarea(): void {
    const titulo = (document.getElementById('titulo') as HTMLInputElement)?.value;
    const descripcion = (document.getElementById('descripcion') as HTMLTextAreaElement)?.value;
    const categoria = (document.getElementById('categoria') as HTMLSelectElement)?.value;
    const prioridad = (document.getElementById('prioridad') as HTMLSelectElement)?.value;
    const fechaEntrega = (document.getElementById('fechaEntrega') as HTMLInputElement)?.value;

    if (!titulo) {
        alert('❌ El título es obligatorio');
        return;
    }

    // Crear nueva tarea
    const nuevaTarea: Tarea = {
        id: crypto.randomUUID(),
        titulo: titulo,
        descripcion: descripcion || '',
        categoria: categoria || 'Personal',
        prioridad: prioridad as 'baja' | 'media' | 'alta',
        fechaEntrega: fechaEntrega || undefined,
        completada: false,
        fechaCreacion: new Date().toISOString()
    };

    // Guardar en localStorage
    const tareas = cargarTareas();
    tareas.push(nuevaTarea);
    guardarTareas(tareas);

    // Limpiar el evento beforeunload
    window.removeEventListener('beforeunload', mostrarAlertaSalida);

    // Volver a la lista
    mostrarListaTareas();
}

// Alerta de salida sin guardar
function mostrarAlertaSalida(e: BeforeUnloadEvent): string {
    const mensaje = '⚠️ Los cambios no guardados se perderán. ¿Seguro que quieres salir?';
    e.preventDefault();
    e.returnValue = mensaje;
    return mensaje;
}

declare global {
    interface Window {
        mostrarCrearTarea: () => void;
    }
}

window.mostrarCrearTarea = mostrarCrearTarea;