
import React from 'react';
import { CURRENCY_TYPES } from '../ utils/constants';


const CalculatorForm = ({ 
  billAmount, 
  currencyType, 
  isLoading, 
  onBillAmountChange, 
  onCurrencyChange, 
  onSubmit,
  onReset,
  darkMode 
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

 
  const CurrencyButton = ({ type, label, isActive }) => (
    <button
      type="button"
      onClick={() => onCurrencyChange(type)}
      className={`
        flex-1 py-3 px-4 rounded-xl font-semibold transition-all duration-300 text-sm md:text-xl
        ${isActive 
          ? 'bg-green-500 text-white shadow-lg transform scale-105' 
          : 'bg-gray-200  text-gray-700  hover:bg-gray-300 '
        }
        ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
      `}
      disabled={isLoading}
    >
      {label}
    </button>
  );

 
  const ResetIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth={2} 
        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
      />
    </svg>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6" dir="rtl">
     
      <div className="space-y-2">
        <label className={`block text-sm font-semibold text-right transition-colors duration-300 mb-2 ${
          darkMode ? "text-white" : "text-gray-500"
        }`}>
          سعر الفاتورة
        </label>
        <input
          type="number"
          step="any"
          value={billAmount}
          onChange={(e) => onBillAmountChange(e.target.value)}
          placeholder="أدخل قيمة فاتورتك"
          className="w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none focus:ring-2 text-right
            bg-gray-50 dark:bg-gray-700 
            border-gray-300 dark:border-gray-600 
            text-gray-900 dark:text-white 
            focus:ring-blue-500 focus:border-blue-500
            hover:border-blue-400 dark:hover:border-blue-500
            "
          required
          disabled={isLoading}
          aria-label="مبلغ الفاتورة"
        />
      </div>

      {/* نوع العملة */}
      <div className="space-y-2">
        <label className={`block text-sm font-semibold text-right transition-colors duration-300 mb-2 ${
          darkMode ? "text-white" : "text-gray-500"
        }`}>
          نوع العملة
        </label>
        <div className="flex gap-4">
          <CurrencyButton 
            type={CURRENCY_TYPES.NEW}
            label="ل.س جديدة"
            isActive={currencyType === CURRENCY_TYPES.NEW}
          />
          <CurrencyButton 
            type={CURRENCY_TYPES.OLD}
            label="ل.س قديمة"
            isActive={currencyType === CURRENCY_TYPES.OLD}
          />
        </div>
      </div>

    
      <div className="grid  grid-cols-1 md:grid-cols-2 gap-4">
       
        <button
          type="submit"
          disabled={isLoading}
          className="flex-1 py-4 px-2 bg-gradient-to-r from-blue-600 to-indigo-600 
            text-white font-bold rounded-xl shadow-lg 
            hover:shadow-xl transform hover:scale-[1.02] 
            transition-all duration-300 
            cursor-pointer
            text-lg"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              جاري الحساب...
            </span>
          ) : (
            ' 📊 احسب الاستهلاك '
          )}
        </button>
        
       
        <button
          type="button"
          onClick={onReset}
          disabled={isLoading}
          className=" px-2 py-4 bg-gradient-to-r from-red-500 to-red-600
            hover:from-red-600 hover:to-red-700
            text-white font-bold rounded-xl shadow-lg 
            hover:shadow-xl transform hover:scale-[1.02] 
            transition-all duration-300 
            flex items-center justify-center gap-1 group
            cursor-pointer text-center"
          aria-label="إعادة تعيين"
        >
          <ResetIcon />
          <span className="text-lg" >إعادة تعيين</span>
        </button>
      </div>
    </form>
  );
};

export default CalculatorForm;