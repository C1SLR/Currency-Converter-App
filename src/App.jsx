import React, { useState, useEffect } from 'react'
import InputBox from './components/InputBox'
import { ThemeProvider } from './context/themeContext'
import { motion } from 'framer-motion'
import useCurrency from './hooks/userCurrency'
import SpaceCursor from './components/SpaceCursor'

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };
  const [amount, setAmount] = useState(1)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("pkr")
  const [convertedAmount, setConvertedAmount] = useState(0)
  const [themeMode, setThemeMode] = useState("light")

  const { currencyOptions, currencyMap, rates, triggerFetch } = useCurrency();

  const lightTheme = () => setThemeMode("light")
  const darkTheme = () => setThemeMode("dark")

  const swap = () => {
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  const convert = async () => {
    const latestRates = await triggerFetch(from); // 1. Uses the manual fetch
    if (latestRates) {
      // 2. IMPORTANT: API uses "USD", your state uses "usd". Use toUpperCase()
      const rate = latestRates[to.toUpperCase()];
      if (rate) {
        setConvertedAmount(amount * rate);
      }
    }
  };

  useEffect(() => {
    const html = document.querySelector('html')
    html.classList.remove("light", "dark")
    html.classList.add(themeMode)
  }, [themeMode])

  // UI rendering continues below...
  return (
    <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
      {/* MAIN CONTAINER with mouse tracking */}
      <div
        onMouseMove={handleMouseMove}
        className="w-full h-screen flex flex-col justify-center items-center space-bg px-4 relative overflow-hidden"
        style={{ cursor: 'auto' }} // FORCES cursor to be visible
      >

        {/* 🌌 THE AURA: Following your mouse */}
        <motion.div
          animate={{ x: mousePos.x - 128, y: mousePos.y - 128 }}
          transition={{ type: "spring", damping: 30, stiffness: 100 }}
          className="fixed top-0 left-0 w-64 h-64 bg-blue-500/30 rounded-full blur-[80px] pointer-events-none z-0"
        />

        {/* Theme Switcher */}
        <button
          onClick={() => themeMode === "light" ? darkTheme() : lightTheme()}
          className="absolute top-8 right-8 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-lg font-bold z-50 hover:bg-white/20 transition-all"
          style={{ cursor: 'pointer' }}
        >
          {themeMode === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>

        {/* Your Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-2xl bg-white/5 dark:bg-slate-900/40 shadow-2xl z-10"
        >
          <form onSubmit={(e) => { e.preventDefault(); convert(); }}>
            {/* ... your InputBoxes ... */}

            <div className="w-full mb-2">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={currencyOptions}
                currencyMap={currencyMap}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(val) => setAmount(val)}
              />
            </div>

            {/* 2. THE SWAP BUTTON */}
            <div className="relative w-full h-1">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border border-white/20 rounded-xl bg-blue-600 text-white px-4 py-1.5 font-bold z-10"
                onClick={swap}
              >
                SWAP
              </button>
            </div>

            {/* 3. THE BOTTOM INPUT BOX */}
            <div className="w-full mt-4 mb-6">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={currencyOptions}
                currencyMap={currencyMap}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-blue-600 text-white px-4 py-4 rounded-2xl font-black text-lg mt-4 shadow-[0_0_20px_rgba(59,130,246,0.4)]"
              style={{ cursor: 'pointer' }}
            >
              Launch Conversion
            </motion.button>
          </form>
        </motion.div>
      </div>
    </ThemeProvider>
  );
}

export default App;