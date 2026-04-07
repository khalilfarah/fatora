import { useState, useCallback } from 'react';
import electricityService from '../services/electricityService';

const useElectricityCalculator = () => {
  const [billAmount, setBillAmount] = useState('');
  const [currencyType, setCurrencyType] = useState('new');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const calculate = useCallback(() => {
    const validation = electricityService.validateBillAmount(billAmount);
    if (!validation.isValid) {
      setError(validation.errorMessage);
      setResult(null);
      return false;
    }

    setIsLoading(true);
    setError('');
    
    try {
      const amount = validation.parsedValue;
      const totalConsumption = electricityService.calculateConsumptionFromBill(amount, currencyType);
      const detailed = electricityService.calculateDetailedConsumption(totalConsumption);
      const pricingInfo = electricityService.getPricingInfo(currencyType);
      
      setResult({
        billAmount: amount,
        totalConsumption: totalConsumption.toFixed(2),
        consumptionPerDay: detailed.consumptionPerDay.toFixed(2),
        consumptionPerMonth: detailed.consumptionPerMonth,
        currencyType,
        pricingInfo
      });
      
      return true;
    } catch (err) {
      setError('حدث خطأ أثناء الحساب، يرجى المحاولة مرة أخرى');
      setResult(null);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [billAmount, currencyType]);

  const reset = useCallback(() => {
    setBillAmount('');
    setCurrencyType('new');
    setResult(null);
    setError('');
    setIsLoading(false);
  }, []);

  return {
    billAmount,
    currencyType,
    result,
    error,
    isLoading,
    setBillAmount,
    setCurrencyType,
    calculate,
    reset  
  };
};

export default useElectricityCalculator;