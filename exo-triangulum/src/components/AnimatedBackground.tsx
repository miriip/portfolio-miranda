import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

// Posición, tamaño y ritmo de cada puntito de luz
const sparkles = Array.from({ length: 16 }, (_, index) => ({
    left: `${(index * 37 + 5) % 100}%`,
    size: 3 + (index % 3) * 2,
    duration: 16 + (index % 5) * 4,
    delay: -index * 2.7,
}));

// Fondo fijo: luces en gradiente, puntitos que suben y una luz que sigue al mouse.
// Las animaciones están en index.css y se apagan si la persona prefiere menos movimiento.
const AnimatedBackground = () => {
    const mouseX = useMotionValue(-600);
    const mouseY = useMotionValue(-600);
    const x = useSpring(mouseX, { stiffness: 60, damping: 20 });
    const y = useSpring(mouseY, { stiffness: 60, damping: 20 });

    useEffect(() => {
        const handleMove = (event: PointerEvent) => {
            if (event.pointerType !== 'mouse') return;
            mouseX.set(event.clientX);
            mouseY.set(event.clientY);
        };
        window.addEventListener('pointermove', handleMove);
        return () => window.removeEventListener('pointermove', handleMove);
    }, [mouseX, mouseY]);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
            <div className="aurora aurora-1" />
            <div className="aurora aurora-2" />
            <div className="aurora aurora-3" />
            <motion.div className="cursor-glow" style={{ x, y }} />
            {sparkles.map(({ left, size, duration, delay }) => (
                <span
                    key={left}
                    className="sparkle"
                    style={{ left, width: size, height: size, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
                />
            ))}
        </div>
    );
};

export default AnimatedBackground;
