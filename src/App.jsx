import React, { useState } from 'react';

import useElectricityCalculator from './ hooks/ useElectricityCalculator';
import ThemeToggle from './components/ ThemeToggle';
import ResultCard from './components/ResultCard';
import { Send } from 'lucide-react';

import CalculatorForm from './components/CalculatorForm';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const {
    billAmount,
    currencyType,
    result,
    error,
    isLoading,
    setBillAmount,
    setCurrencyType,
    calculate,
    reset,
  } = useElectricityCalculator();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  const currentYear = new Date().getFullYear();

  return (
    <div
      className={`min-h-screen py-12 px-4 transition-all duration-500 ${
        darkMode
          ? 'dark bg-gray-900'
          : 'bg-gradient-to-br from-blue-50 to-indigo-100'
      }`}
    >
      <ThemeToggle darkMode={darkMode} onToggle={toggleDarkMode} />

      <div className="max-w-4xl mx-auto">
        <div
          className={`rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 ${
            darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'
          }`}
        >
          <div className="p-8 md:p-12">
            <h1
              className={`font-bold mb-1 text-center transition-colors duration-300 text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text p-4 text-xl md:text-5xl lg:text-6xl leading-tight py-2  w-full`}
            >
              حاسبة فاتورة الكهرباء
            </h1>
            <p
              className={`text-center mb-8 text-xs md:text-lg ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}
            >
              احسب استهلاكك بالكيلوواط/ساعة من سعر الفاتورة
            </p>

            <CalculatorForm
              billAmount={billAmount}
              currencyType={currencyType}
              isLoading={isLoading}
              onBillAmountChange={setBillAmount}
              onCurrencyChange={setCurrencyType}
              onSubmit={calculate}
              onReset={reset}
              darkMode={darkMode}
            />

            {error && (
              <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-xl">
                <p className="text-center font-bold">
                  {' '}
                  ⚠️ {error} هناك خطأ بالإدخال{' '}
                </p>
              </div>
            )}

            {result && (
              <div className="mt-8 space-y-6 animate-fadeIn">
                <ResultCard result={result} />

                <div
                  className={`p-6 rounded-2xl transition-all duration-300 ${
                    darkMode
                      ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700'
                      : 'bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-5 pb-2 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-2xl">📊</span>
                    <h3
                      className={`text-base font-bold ${
                        darkMode ? 'text-gray-200' : 'text-gray-800'
                      }`}
                    >
                      تفاصيل التعرفة
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* الشريحة الأولى */}
                    <div
                      className={`p-4 rounded-xl text-center transition-all duration-300 hover:scale-105 ${
                        darkMode
                          ? 'bg-green-900/20 border border-green-800'
                          : 'bg-white border border-green-200 shadow-sm'
                      }`}
                    >
                      <div className="text-3xl mb-2">⚡</div>
                      <p
                        className={`text-lg md:text-xl font-bold mb-1 ${
                          darkMode ? 'text-green-400' : 'text-green-700'
                        }`}
                      >
                        الشريحة الأولى
                      </p>
                      <p
                        className={`text-xs mb-3 ${
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}
                      >
                        حتى {result.pricingInfo.tier1Limit} كيلوواط
                      </p>
                      <div className="flex items-center justify-center gap-1">
                        <span
                          className={`text-2xl font-bold ${
                            darkMode ? 'text-green-400' : 'text-green-700'
                          }`}
                        >
                          {result.pricingInfo.tier1Price}
                        </span>
                        <span
                          className={`text-xs ${
                            darkMode ? 'text-gray-400' : 'text-gray-500'
                          }`}
                        >
                          {result.pricingInfo.currencyName}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">
                        لكل كيلوواط/ساعة
                      </p>
                    </div>

                    {/* الشريحة الثانية */}
                    <div
                      className={`p-4 rounded-xl text-center transition-all duration-300 hover:scale-105 ${
                        darkMode
                          ? 'bg-orange-900/20 border border-orange-800'
                          : 'bg-white border border-orange-200 shadow-sm'
                      }`}
                    >
                      <div className="text-3xl mb-2">🔥</div>
                      <p
                        className={`text-lg md:text-xl font-bold mb-1 ${
                          darkMode ? 'text-orange-400' : 'text-orange-700'
                        }`}
                      >
                        الشريحة الثانية
                      </p>
                      <p
                        className={`text-xs mb-3 ${
                          darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}
                      >
                        أكثر من {result.pricingInfo.tier1Limit} كيلوواط
                      </p>
                      <div className="flex items-center justify-center gap-1">
                        <span
                          className={`text-2xl font-bold ${
                            darkMode ? 'text-orange-400' : 'text-orange-700'
                          }`}
                        >
                          {result.pricingInfo.tier2Price}
                        </span>
                        <span
                          className={`text-xs ${
                            darkMode ? 'text-gray-400' : 'text-gray-500'
                          }`}
                        >
                          {result.pricingInfo.currencyName}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">
                        لكل كيلوواط/ساعة
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <a
  href="https://t.me/KhalilFarah_Tech/24"
  target="_blank"
  rel="noopener noreferrer"
  className="group mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-[#E0F2FE] to-[#BAE6FD] px-6 py-3 font-medium text-[#0369A1] transition-all duration-300 hover:shadow-md hover:shadow-[#0284C7]/30 hover:bg-gradient-to-r hover:from-[#BAE6FD] hover:to-[#E0F2FE]"
>
  <span className="text-center text-lg sm:text-xl">
    تحميل تطبيق ترشيد من قناة التلغرام
  </span>
  <Send size={22} className="transition-transform duration-300 group-hover:translate-x-1 text-[#0369A1]" />
</a>

        <div className="text-center mt-8 text-sm opacity-75">
          <p className={darkMode ? 'text-white' : 'text-gray-900'}>
            حاسبة فاتورة الكهرباء | جميع الحقوق محفوظة © {currentYear}
          </p>
          <p className={darkMode ? 'text-white' : 'text-gray-900'}>
            المهندس خليل فرح
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
}

export default App;
