import type { Tarea } from '../types/tarea';

// Función principal: mostrar todas las tareas
export function mostrarListaTareas(): void {
    const app = document.getElementById('app');
    if (!app) return;

    // Cargar tareas desde localStorage
    const tareas = cargarTareas();

    // Generar HTML de la lista
    let html = `
        <div class="lista-container">
            <h1>📋 Mis Tareas</h1>
            
            <div class="filtros-container">
                <button class="btn btn-primary" onclick="filtrarEstado('todas')">📌 Todas</button>
                <button class="btn btn-success" onclick="filtrarEstado('completadas')">✅ Completadas</button>
                <button class="btn btn-warning" onclick="filtrarEstado('pendientes')">⏳ Pendientes</button>
                
                <select id="filtroPrioridad" onchange="filtrarPrioridad(this.value)">
                    <option value="todas">⚡ Todas las prioridades</option>
                    <option value="baja">🟢 Baja</option>
                    <option value="media">🟡 Media</option>
                    <option value="alta">🔴 Alta</option>
                </select>
                
                <input type="text" id="busqueda" placeholder="🔍 Buscar tarea..." oninput="buscarTarea(this.value)" />
            </div>
            
            <button class="btn btn-primary btn-agregar" onclick="mostrarCrearTarea()">➕ Agregar Tarea</button>
            
            <div id="lista-tareas">
    `;

    if (tareas.length === 0) {
        html += `<p class="mensaje-vacio">📭 No hay tareas aún. ¡Crea una!</p>`;
    } else {
        tareas.forEach(tarea => {
            html += crearTarjetaTarea(tarea);
        });
    }

    html += `</div></div>`;
    app.innerHTML = html;
}

// Función para crear una tarjeta de tarea individual
function crearTarjetaTarea(tarea: Tarea): string {
    const estadoClass = tarea.completada ? 'completada' : 'pendiente';
    const checkIcon = tarea.completada ? '✅' : '⬜';

    // Determinar el emoji de prioridad
    let prioridadEmoji = '🟢';
    if (tarea.prioridad === 'media') prioridadEmoji = '🟡';
    if (tarea.prioridad === 'alta') prioridadEmoji = '🔴';

    return `
        <div class="tarea-tarjeta ${estadoClass}" data-id="${tarea.id}">
            <div class="tarea-contenido">
                <h3 onclick="mostrarDetalleTarea('${tarea.id}')">${tarea.titulo}</h3>
                <p>${tarea.descripcion || 'Sin descripción'}</p>
                <div class="etiquetas">
                    <span class="categoria">📂 ${tarea.categoria}</span>
                    <span class="prioridad ${tarea.prioridad}">${prioridadEmoji} ${tarea.prioridad}</span>
                    ${tarea.fechaEntrega ? `<span class="fecha">📅 ${tarea.fechaEntrega}</span>` : ''}
                    <span class="estado">${tarea.completada ? '✅ Completada' : '⏳ Pendiente'}</span>
                </div>
            </div>
            <div class="tarea-acciones">
                <button class="btn btn-success" onclick="toggleCompletada('${tarea.id}')" title="Marcar como completada">
                    ${checkIcon}
                </button>
                <button class="btn btn-warning" onclick="mostrarEditarTarea('${tarea.id}')" title="Editar tarea">
                    ✏️
                </button>
                <button class="btn btn-danger" onclick="confirmarEliminar('${tarea.id}')" title="Eliminar tarea">
                    🗑️
                </button>
            </div>
        </div>
    `;
}

// Cargar tareas desde localStorage
export function cargarTareas(): Tarea[] {
    try {
        const data = localStorage.getItem('tareas');
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error al cargar tareas:', error);
        return [];
    }
}

// Guardar tareas en localStorage
export function guardarTareas(tareas: Tarea[]): void {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

// ============================================
// FUNCIONES PARA LOS BOTONES (globales)
// ============================================

// Marcar/desmarcar como completada
export function toggleCompletada(id: string): void {
    const tareas = cargarTareas();
    const index = tareas.findIndex(t => t.id === id);
    if (index !== -1) {
        tareas[index].completada = !tareas[index].completada;
        guardarTareas(tareas);
        mostrarListaTareas();
    }
}

// Confirmar eliminación (muestra un modal)
export function confirmarEliminar(id: string): void {
    const app = document.getElementById('app');
    if (!app) return;

    const modalHTML = `
        <div class="modal-overlay" id="modalEliminar">
            <div class="modal tarjeta-confirmacion">
                <h2>⚠️ ¿Estás seguro?</h2>
                <p>Esta acción no se puede deshacer. ¿Deseas eliminar esta tarea?</p>
                <div class="modal-acciones">
                    <button class="btn btn-danger" onclick="eliminarTarea('${id}')">✖️ Eliminar</button>
                    <button class="btn btn-primary" onclick="cerrarModal()">✅ Cancelar</button>
                </div>
            </div>
        </div>
    `;

    app.innerHTML += modalHTML;
}

// Eliminar tarea definitivamente
export function eliminarTarea(id: string): void {
    let tareas = cargarTareas();
    tareas = tareas.filter(t => t.id !== id);
    guardarTareas(tareas);
    cerrarModal();
    mostrarListaTareas();
}

// Cerrar modal
export function cerrarModal(): void {
    const modal = document.getElementById('modalEliminar');
    if (modal) modal.remove();
}

// ============================================
// FILTROS Y BÚSQUEDA
// ============================================

export function filtrarEstado(filtro: string): void {
    const tareas = cargarTareas();
    const app = document.getElementById('app');
    if (!app) return;

    let tareasFiltradas = tareas;
    if (filtro === 'completadas') {
        tareasFiltradas = tareas.filter(t => t.completada === true);
    } else if (filtro === 'pendientes') {
        tareasFiltradas = tareas.filter(t => t.completada === false);
    }

    // Actualizar solo el contenedor de tareas
    const contenedor = document.getElementById('lista-tareas');
    if (contenedor) {
        if (tareasFiltradas.length === 0) {
            contenedor.innerHTML = `<p class="mensaje-vacio">📭 No hay tareas en este filtro</p>`;
        } else {
            contenedor.innerHTML = tareasFiltradas.map(t => crearTarjetaTarea(t)).join('');
        }
    }
}

export function filtrarPrioridad(prioridad: string): void {
    const tareas = cargarTareas();
    const contenedor = document.getElementById('lista-tareas');
    if (!contenedor) return;

    let tareasFiltradas = tareas;
    if (prioridad !== 'todas') {
        tareasFiltradas = tareas.filter(t => t.prioridad === prioridad);
    }

    if (tareasFiltradas.length === 0) {
        contenedor.innerHTML = `<p class="mensaje-vacio">📭 No hay tareas con esta prioridad</p>`;
    } else {
        contenedor.innerHTML = tareasFiltradas.map(t => crearTarjetaTarea(t)).join('');
    }
}

export function buscarTarea(texto: string): void {
    const tareas = cargarTareas();
    const contenedor = document.getElementById('lista-tareas');
    if (!contenedor) return;

    const textoLower = texto.toLowerCase().trim();
    if (!textoLower) {
        // Si no hay texto, mostrar todas
        mostrarListaTareas();
        return;
    }

    const tareasFiltradas = tareas.filter(t => 
        t.titulo.toLowerCase().includes(textoLower) ||
        t.descripcion.toLowerCase().includes(textoLower)
    );

    if (tareasFiltradas.length === 0) {
        contenedor.innerHTML = `<p class="mensaje-vacio">🔍 No se encontraron tareas con "${texto}"</p>`;
    } else {
        contenedor.innerHTML = tareasFiltradas.map(t => crearTarjetaTarea(t)).join('');
    }
}

// ============================================
// DETALLE DE TAREA (al hacer click en el título)
// ============================================

export function mostrarDetalleTarea(id: string): void {
    const tareas = cargarTareas();
    const tarea = tareas.find(t => t.id === id);
    if (!tarea) return;

    const app = document.getElementById('app');
    if (!app) return;

    const modalHTML = `
        <div class="modal-overlay" id="modalDetalle">
            <div class="modal tarjeta-detalle">
                <h2>📄 ${tarea.titulo}</h2>
                <p><strong>Descripción:</strong> ${tarea.descripcion || 'Sin descripción'}</p>
                <p><strong>Categoría:</strong> 📂 ${tarea.categoria}</p>
                <p><strong>Prioridad:</strong> ${tarea.prioridad}</p>
                ${tarea.fechaEntrega ? `<p><strong>Fecha de entrega:</strong> 📅 ${tarea.fechaEntrega}</p>` : ''}
                <p><strong>Estado:</strong> ${tarea.completada ? '✅ Completada' : '⏳ Pendiente'}</p>
                <p><strong>Creada:</strong> ${new Date(tarea.fechaCreacion).toLocaleDateString()}</p>
                <div class="modal-acciones">
                    <button class="btn btn-primary" onclick="cerrarModal()">Cerrar</button>
                </div>
            </div>
        </div>
    `;

    app.innerHTML += modalHTML;
}

// ============================================
// DECLARACIONES GLOBALES (para que los onclick funcionen)
// ============================================

declare global {
    interface Window {
        mostrarListaTareas: () => void;
        toggleCompletada: (id: string) => void;
        confirmarEliminar: (id: string) => void;
        eliminarTarea: (id: string) => void;
        cerrarModal: () => void;
        mostrarCrearTarea: () => void;
        mostrarEditarTarea: (id: string) => void;
        mostrarDetalleTarea: (id: string) => void;
        filtrarEstado: (filtro: string) => void;
        filtrarPrioridad: (prioridad: string) => void;
        buscarTarea: (texto: string) => void;
    }
}

window.mostrarListaTareas = mostrarListaTareas;
window.toggleCompletada = toggleCompletada;
window.confirmarEliminar = confirmarEliminar;
window.eliminarTarea = eliminarTarea;
window.cerrarModal = cerrarModal;
window.mostrarDetalleTarea = mostrarDetalleTarea;
window.filtrarEstado = filtrarEstado;
window.filtrarPrioridad = filtrarPrioridad;
window.buscarTarea = buscarTarea;