/* App.jsx */

/* App.jsx */

import { useState } from "react";
import useCurrencyInfo from "./hooks/useCurrencyinfo";
import "./App.css";
import InputBox from "./components/inputBox";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);

  // Swap Function
  const swap = () => {
    setFrom(to);
    setTo(from);

    setAmount(Number(convertedAmount));
    setConvertedAmount(amount);
  };

  // Convert Function
  const convert = () => {
    if (currencyInfo[to]) {
      const result = amount * currencyInfo[to];

      setConvertedAmount(result.toFixed(2));
    }
  };

  return (
    <div
      className="w-full min-h-screen flex justify-center items-center bg-cover bg-no-repeat px-4"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/free-vector/gradient-stock-market-concept_23-2149166910.jpg?semt=ais_items_boosted&w=740')",
      }}
    >
      <div className="w-full max-w-md mx-auto">

        <div className="border border-white/30 rounded-2xl p-5 backdrop-blur-md bg-white/20 shadow-xl">

          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >

            {/* From */}
            <div className="w-full mb-4">
              <InputBox
                label="From"
                amount={amount}
                currencyOption={options}
                onCurrencyChange={(currency) =>
                  setFrom(currency)
                }
                onAmountChange={(value) =>
                  setAmount(Number(value))
                }
                selectCurrency={from}
              />
            </div>

            {/* Swap Button */}
            <div className="relative w-full h-8">

              <button
                type="button"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 hover:bg-blue-700 text-white px-4 py-1"
                onClick={swap}
              >
                Swap
              </button>

            </div>

            {/* To */}
            <div className="w-full mt-4 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOption={options}
                onCurrencyChange={(currency) =>
                  setTo(currency)
                }
                selectCurrency={to}
                amountDisable
              />
            </div>

            {/* Convert Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg text-lg font-semibold"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default App;