import type { Tarea } from '../types/tarea';
import { mostrarListaTareas, guardarTareas, cargarTareas } from './ListaTareas';

export function mostrarEditarTarea(id: string): void {
    const app = document.getElementById('app');
    if (!app) return;

    const tareas = cargarTareas();
    const tarea = tareas.find((t: Tarea) => t.id === id);

    if (!tarea) {
        alert('❌ Tarea no encontrada');
        return;
    }

    const html = `
        <div class="editar-container">
            <h2>✏️ Editar Tarea</h2>
            <form id="formEditarTarea">
                <div class="campo">
                    <label for="editTitulo">Título *</label>
                    <input type="text" id="editTitulo" value="${tarea.titulo}" required />
                </div>
                <div class="campo">
                    <label for="editDescripcion">Descripción</label>
                    <textarea id="editDescripcion">${tarea.descripcion}</textarea>
                </div>
                <div class="campo">
                    <label for="editCategoria">Categoría</label>
                    <select id="editCategoria">
                        <option value="Trabajo" ${tarea.categoria === 'Trabajo' ? 'selected' : ''}>💼 Trabajo</option>
                        <option value="Personal" ${tarea.categoria === 'Personal' ? 'selected' : ''}>🧑‍💻 Personal</option>
                        <option value="Estudio" ${tarea.categoria === 'Estudio' ? 'selected' : ''}>📚 Estudio</option>
                        <option value="Hogar" ${tarea.categoria === 'Hogar' ? 'selected' : ''}>🏠 Hogar</option>
                        <option value="Otro" ${tarea.categoria === 'Otro' ? 'selected' : ''}>📌 Otro</option>
                    </select>
                </div>
                <div class="campo">
                    <label for="editPrioridad">Prioridad</label>
                    <select id="editPrioridad">
                        <option value="baja" ${tarea.prioridad === 'baja' ? 'selected' : ''}>🟢 Baja</option>
                        <option value="media" ${tarea.prioridad === 'media' ? 'selected' : ''}>🟡 Media</option>
                        <option value="alta" ${tarea.prioridad === 'alta' ? 'selected' : ''}>🔴 Alta</option>
                    </select>
                </div>
                <div class="campo">
                    <label for="editFechaEntrega">Fecha de Entrega</label>
                    <input type="date" id="editFechaEntrega" value="${tarea.fechaEntrega || ''}" />
                </div>
                <div class="botones-form">
                    <button type="submit" class="btn btn-primary">💾 Guardar Cambios</button>
                    <button type="button" class="btn btn-secondary" onclick="mostrarListaTareas()">❌ Cancelar</button>
                </div>
            </form>
        </div>
    `;

    app.innerHTML = html;

    const form = document.getElementById('formEditarTarea');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        guardarEdicionTarea(id);
    });
}

function guardarEdicionTarea(id: string): void {
    const titulo = (document.getElementById('editTitulo') as HTMLInputElement)?.value;
    const descripcion = (document.getElementById('editDescripcion') as HTMLTextAreaElement)?.value;
    const categoria = (document.getElementById('editCategoria') as HTMLSelectElement)?.value;
    const prioridad = (document.getElementById('editPrioridad') as HTMLSelectElement)?.value;
    const fechaEntrega = (document.getElementById('editFechaEntrega') as HTMLInputElement)?.value;

    if (!titulo) {
        alert('❌ El título es obligatorio');
        return;
    }

    const tareas = cargarTareas();
    const index = tareas.findIndex((t: Tarea) => t.id === id);

    if (index !== -1) {
        tareas[index] = {
            ...tareas[index],
            titulo: titulo,
            descripcion: descripcion || '',
            categoria: categoria || 'Personal',
            prioridad: prioridad as 'baja' | 'media' | 'alta',
            fechaEntrega: fechaEntrega || undefined
        };

        guardarTareas(tareas);
    }

    mostrarListaTareas();
}

declare global {
    interface Window {
        mostrarEditarTarea: (id: string) => void;
    }
}

window.mostrarEditarTarea = mostrarEditarTarea;