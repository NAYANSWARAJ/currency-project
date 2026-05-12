import React from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  currencyOption = [],
  onCurrencyChange,
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  return (
    <div
      className={`bg-white p-4 rounded-lg text-sm flex gap-4 ${className}`}
    >
      {/* Left */}
      <div className="w-1/2">
        
        <label className="text-gray-500 mb-2 inline-block">
          {label}
        </label>

        <input
          className="outline-none w-full bg-transparent text-black text-lg"
          type="number"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            onAmountChange &&
            onAmountChange(Number(e.target.value))
          }
        />
      </div>

      {/* Right */}
      <div className="w-1/2 flex flex-col items-end">
        
        <p className="text-gray-500 mb-2">
          Currency Type
        </p>

        <select
          className="rounded-lg px-2 py-1 bg-gray-100 cursor-pointer outline-none"
          value={selectCurrency}
          disabled={currencyDisable}
          onChange={(e) =>
            onCurrencyChange &&
            onCurrencyChange(e.target.value)
          }
        >
          {currencyOption.map((currency) => (
            <option
              key={currency}
              value={currency}
            >
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;