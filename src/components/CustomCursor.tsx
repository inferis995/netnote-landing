import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface CustomCursorProps {
    theme?: 'light' | 'dark';
}

export const CustomCursor = ({ theme = 'dark' }: CustomCursorProps) => {
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const [isHovering, setIsHovering] = useState(false);

    // Inverted colors: white cursor on dark theme, black on light
    const cursorColor = theme === 'dark' ? '#ffffff' : '#000000';
    const cursorBorderColor = theme === 'dark' ? '#ffffff' : '#000000';

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            setIsHovering(
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') !== null ||
                target.closest('a') !== null
            );
        };

        window.addEventListener('mousemove', moveCursor, { passive: true });
        window.addEventListener('mouseover', onMouseOver, { passive: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', onMouseOver);
        };
    }, []);

    return (
        <>
            <motion.div
                className="fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: "-50%",
                    translateY: "-50%",
                    backgroundColor: cursorColor,
                }}
                animate={{
                    scale: isHovering ? 2.5 : 1,
                }}
                transition={{ duration: 0.05 }}
            />

            <motion.div
                className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9998] opacity-50"
                style={{
                    x: useSpring(cursorX, { damping: 40, stiffness: 600 }),
                    y: useSpring(cursorY, { damping: 40, stiffness: 600 }),
                    translateX: "-50%",
                    translateY: "-50%",
                    border: `1px solid ${cursorBorderColor}`,
                }}
                animate={{
                    scale: isHovering ? 1.5 : 1,
                }}
                transition={{ duration: 0.2 }}
            />
        </>
    );
};
