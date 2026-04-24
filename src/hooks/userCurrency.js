import { useState, useEffect } from "react";
import axios from "axios"; // Use axios directly to avoid config conflicts

const useCurrency = () => {
    const [currencyOptions, setCurrencyOptions] = useState([]);
    const [currencyMap, setCurrencyMap] = useState({});
    const [rates, setRates] = useState({});

    // Replace with your actual API Key
    const API_KEY = "9faabc41bd5421808cb25759"; 

    useEffect(() => {
        // Fetching codes directly using the full URL
        axios.get(`https://v6.exchangerate-api.com/v6/${API_KEY}/codes`)
            .then((res) => {
                if (res.data && res.data.supported_codes) {
                    const codes = [];
                    const names = {};
                    res.data.supported_codes.forEach(([code, name]) => {
                        const lowerCode = code.toLowerCase();
                        codes.push(lowerCode);
                        names[lowerCode] = name;
                    });
                    setCurrencyOptions(codes);
                    setCurrencyMap(names);
                }
            })
            .catch((err) => console.error("Names Load Error:", err));
    }, []);

    const triggerFetch = async (base) => {
        if (!base || base.length !== 3) return null;
        try {
            const res = await axios.get(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${base.toUpperCase()}`);
            setRates(res.data.conversion_rates);
            return res.data.conversion_rates;
        } catch (err) {
            console.error("Rate Fetch Error:", err);
            return null;
        }
    };

    return { currencyOptions, currencyMap, rates, triggerFetch };
};

export default useCurrency;