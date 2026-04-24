import React, { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";

const SpaceCursor = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMove);
        return () => window.removeEventListener("mousemove", handleMove);
    }, []);

    // Physics settings for that "heavy/aesthetic" lag
    const springConfig = { stiffness: 60, damping: 20 };
    const x = useSpring(mousePos.x, springConfig);
    const y = useSpring(mousePos.y, springConfig);

    return (
        <motion.div
            style={{
                position: "fixed",
                left: 0,
                top: 0,
                x,
                y,
                translateX: "-50%",
                translateY: "-50%",
            }}
            // This creates a glowing blue "nebula" that follows your real mouse
            className="w-64 h-64 bg-blue-500/20 rounded-full pointer-events-none z-0 blur-[80px]"
        />
    );
};

export default SpaceCursor;