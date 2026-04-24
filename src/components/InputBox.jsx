import React, { useId } from 'react'
import { motion } from 'framer-motion'

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    currencyMap = {},
    amountDisable = false,
    currencyDisable = false,
}) {
    const amountInputId = useId()

    return (
        <motion.div
            whileHover={{ scale: 1.01 }}
            className="bg-white dark:bg-slate-800 p-5 rounded-2xl flex border border-slate-200 dark:border-slate-700 shadow-sm"
        >
            <div className="w-1/2">
                <label htmlFor={amountInputId} className="text-slate-400 dark:text-slate-500 mb-2 inline-block text-xs font-bold uppercase">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5 text-slate-900 dark:text-white font-semibold text-xl"
                    type="number"
                    placeholder="0"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>

            <div className="w-1/2 flex flex-col items-end">
                <p className="text-slate-400 dark:text-slate-500 mb-2 text-xs uppercase font-bold">Currency</p>

                <input
                    list={`list-${label}`}
                    value={selectCurrency.toUpperCase()}

                    // 1. AUTO-SELECT: When you click the box, it highlights the text 
                    // so you can just start typing your new country immediately.
                    onFocus={(e) => e.target.select()}

                    onChange={(e) => {
                        const inputVal = e.target.value.toUpperCase();

                        // 2. IMMEDIATE FEEDBACK: This keeps the cursor from jumping
                        onCurrencyChange && onCurrencyChange(inputVal.toLowerCase());

                        // 3. NAME MATCHING: If they type/select a full country name
                        const foundCode = Object.keys(currencyMap).find(
                            (code) => currencyMap[code].toUpperCase() === inputVal
                        );

                        if (foundCode) {
                            onCurrencyChange && onCurrencyChange(foundCode.toLowerCase());
                        }
                    }}
                    className="w-full bg-slate-100 dark:bg-slate-700 px-3 py-2 rounded-xl outline-none text-right font-bold text-slate-700 dark:text-slate-200"
                    placeholder="Search..."
                />

                <datalist id={`list-${label}`}>
                    {currencyOptions.map((code) => (
                        <option key={code} value={code.toUpperCase()}>
                            {currencyMap[code] || code.toUpperCase()}
                        </option>
                    ))}
                </datalist>
            </div>
        </motion.div>
    );
}

export default InputBox;