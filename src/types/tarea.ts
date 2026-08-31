// Definir el tipo de dato de una tarea
export interface Tarea {
    id: string;
    titulo: string;
    descripcion: string;
    categoria: string;
    prioridad: 'baja' | 'media' | 'alta';
    fechaEntrega?: string; // Opcional
    completada: boolean;
    fechaCreacion: string;
}

// Definir el estado de la aplicación (filtros y búsqueda)
export interface EstadoApp {
    tareas: Tarea[];
    filtroEstado: 'todas' | 'completadas' | 'pendientes';
    filtroPrioridad: 'todas' | 'baja' | 'media' | 'alta';
    busqueda: string;
}