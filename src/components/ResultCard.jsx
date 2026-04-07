
import React from 'react';

const CARD_CONFIGS = [
  {
    id: 'bill',
    icon: '💰',
    bgColor: 'bg-purple-100 dark:bg-purple-900/50',
    textColor: 'text-purple-600 dark:text-purple-400',
    title: 'سعر الفاتورة',
    subtitle: 'المبلغ المدفوع',
    unitKey: 'currency',
    valueKey: 'billAmount',
    valueFormatter: (value) => value.toFixed(2),
  },
  {
    id: 'consumption',
    icon: '⚡',
    bgColor: 'bg-blue-100 dark:bg-blue-900/50',
    textColor: 'text-blue-600 dark:text-blue-400',
    title: 'الاستهلاك الكلي',
    subtitle: 'خلال شهرين',
    unit: 'كيلوواط/ساعة',
    valueKey: 'totalConsumption',
    valueFormatter: (value) => value,
  },
  {
    id: 'daily',
    icon: '📅',
    bgColor: 'bg-green-100 dark:bg-green-900/50',
    textColor: 'text-green-600 dark:text-green-400',
    title: 'الاستهلاك اليومي',
    subtitle: 'المتوسط اليومي',
    unit: 'كيلوواط/ساعة',
    valueKey: 'consumptionPerDay',
    valueFormatter: (value) => value,
  },
];


const TYPOGRAPHY_CLASSES = {
  value: 'text-2xl sm:text-3xl lg:text-4xl text-wrap font-bold break-words leading-tight',
  title: 'text-xs sm:text-sm text-gray-500 font-medium',
  subtitle: 'text-xs sm:text-base font-semibold text-gray-700 dark:text-gray-300 mt-0.5',
  unit: 'text-xs sm:text-sm text-gray-500 mt-1',
};


const InfoCard = ({ config, value, unit }) => {
  return (
    <div className="group flex flex-col sm:flex-row items-start  justify-between p-3 sm:p-4 md:p-5 rounded-xl bg-white  shadow-sm hover:shadow-md transition-all duration-300 hover:scale-[1.02] gap-3 sm:gap-4 md:gap-5">
      
    
      <div className="flex items-center justify-center gap-3 sm:gap-4  ">
        
        <div className={`w-10 h-10 rounded-xl ${config.bgColor} flex items-center justify-center text-xl sm:text-2xl md:text-3xl group-hover:scale-110 transition-transform flex-shrink-0`}>
          {config.icon}
        </div>
        
       
        <div >
          <p className={TYPOGRAPHY_CLASSES.title}>{config.title}</p>
          <p className={TYPOGRAPHY_CLASSES.subtitle}>{config.subtitle}</p>
        </div>
      </div>

     
      <div className="text-center md:text-left w-full sm:w-auto sm:text-right pr-0 sm:pr-2">
        <p className={`${TYPOGRAPHY_CLASSES.value} ${config.textColor}`}>{value}</p>
        <p className={TYPOGRAPHY_CLASSES.unit}>{unit}</p>
      </div>
    </div>
  );
};

const ResultCard = ({ result }) => {
  const currencyName = result.currencyType === 'new' 
    ? 'ليرة سورية جديدة' 
    : 'ليرة سورية قديمة';

  
  const prepareCardData = () => {
    return CARD_CONFIGS.map(config => {
      let value = result[config.valueKey];
      let unit = config.unit;
      
     
      if (config.unitKey === 'currency') {
        unit = currencyName;
        value = config.valueFormatter(value);
      } else {
        value = config.valueFormatter(value);
      }
      
      return { config, value, unit };
    });
  };

  const cardsData = prepareCardData();

  return (
    <div className="p-4 sm:p-5 md:p-6 rounded-2xl transition-all duration-300 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:bg-gradient-to-br dark:from-gray-800 dark:via-gray-800 dark:to-gray-900 shadow-lg w-full">
      
     
      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-5 md:mb-6 pb-3 sm:pb-4 border-b border-green-200 dark:border-gray-600">
        <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-green-500 dark:bg-green-600 flex items-center justify-center shadow-md flex-shrink-0">
          <span className="text-base sm:text-xl md:text-2xl">📊</span>
        </div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-green-800 dark:text-green-400">
          النتائج الأساسية
        </h2>
      </div>

     
      <div className="space-y-3 sm:space-y-4 md:space-y-5">
        {cardsData.map(({ config, value, unit }) => (
          <InfoCard 
            key={config.id} 
            config={config} 
            value={value} 
            unit={unit} 
          />
        ))}
      </div>
    </div>
  );
};

export default ResultCard;