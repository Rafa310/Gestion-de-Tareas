// Mostrar modal de confirmación de salida (cuando hay cambios sin guardar)
export function mostrarModalSalida(): void {
    const app = document.getElementById('app');
    if (!app) return;

    const modalHTML = `
        <div class="modal-overlay" id="modalSalida">
            <div class="modal tarjeta-salida">
                <h2>⚠️ ¿Seguro que quieres salir?</h2>
                <p>Los cambios no guardados se perderán.</p>
                <div class="modal-acciones">
                    <button class="btn btn-danger" onclick="confirmarSalida()">✖️ Salir</button>
                    <button class="btn btn-primary" onclick="cerrarModalSalida()">✅ Continuar</button>
                </div>
            </div>
        </div>
    `;

    app.innerHTML += modalHTML;
}

export function confirmarSalida(): void {
    window.close();
}

export function cerrarModalSalida(): void {
    const modal = document.getElementById('modalSalida');
    if (modal) modal.remove();
}

declare global {
    interface Window {
        mostrarModalSalida: () => void;
        confirmarSalida: () => void;
        cerrarModalSalida: () => void;
    }
}

window.mostrarModalSalida = mostrarModalSalida;
window.confirmarSalida = confirmarSalida;
window.cerrarModalSalida = cerrarModalSalida;