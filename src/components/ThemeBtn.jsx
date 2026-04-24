import React from 'react'
import { motion } from 'framer-motion'
import useTheme from '../context/themeContext'

function ThemeBtn() {
    const { themeMode, lightTheme, darkTheme } = useTheme()

    const toggleTheme = () => {
        if (themeMode === "light") darkTheme()
        else lightTheme()
    }

    return (
        <div 
            onClick={toggleTheme}
            className="flex w-16 h-8 bg-slate-300 dark:bg-slate-700 rounded-full p-1 cursor-pointer transition-colors duration-300 relative"
        >
            <motion.div 
                animate={{ x: themeMode === "light" ? 0 : 32 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="w-6 h-6 bg-white dark:bg-blue-500 rounded-full shadow-md flex items-center justify-center text-xs"
            >
                {themeMode === "light" ? "☀️" : "🌙"}
            </motion.div>
        </div>
    )
}

export default ThemeBtn