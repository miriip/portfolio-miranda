// Fondo fijo con luces en gradiente que se mueven despacio.
// La animación está en index.css y se apaga si la persona prefiere menos movimiento.
const AnimatedBackground = () => (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
    </div>
);

export default AnimatedBackground;
