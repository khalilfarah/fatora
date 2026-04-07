import { MONTHS, PRICES } from "../ utils/constants";


class ElectricityService {
  /**
   * حساب الاستهلاك من سعر الفاتورة (طريقة عكسية)
   * @param {number} billAmount - قيمة الفاتورة
   * @param {string} currencyType - نوع العملة ('new' أو 'old')
   * @returns {number} - إجمالي الاستهلاك بالكيلوواط/ساعة
   */
  calculateConsumptionFromBill(billAmount, currencyType) {
    const { tier1: priceTier1, tier2: priceTier2 } = PRICES[currencyType];
    let consumption = 0;
    let remainingAmount = billAmount;

    // الشريحة الأولى (حتى 300 كيلوواط)
    const tier1Cost = 300 * priceTier1;
    if (remainingAmount <= tier1Cost) {
      consumption = remainingAmount / priceTier1;
    } else {
      consumption = 300;
      remainingAmount -= tier1Cost;
      // الشريحة الثانية
      consumption += remainingAmount / priceTier2;
    }

    return consumption;
  }

  /**
   * حساب الاستهلاك اليومي والتفصيل الشهري
   * @param {number} totalConsumption - إجمالي الاستهلاك خلال شهرين
   * @returns {Object} - الاستهلاك اليومي وتفصيل شهري
   */
  calculateDetailedConsumption(totalConsumption) {
    const consumptionPerDay = totalConsumption / 60; 

    const consumptionPerMonth = MONTHS.map(month => ({
      name: month.name,
      consumption: consumptionPerDay * month.days,
      days: month.days
    }));

    return {
      consumptionPerDay,
      consumptionPerMonth
    };
  }

  /**
   * التحقق من صحة رقم الإدخال
   * @param {string|number} value - القيمة المدخلة
   * @returns {Object} - { isValid, errorMessage, parsedValue }
   */
  validateBillAmount(value) {
    if (!value || value === '') {
      return { isValid: false, errorMessage: 'الرجاء إدخال قيمة الفاتورة', parsedValue: null };
    }

    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
      return { isValid: false, errorMessage: 'الرجاء إدخال رقم صحيح', parsedValue: null };
    }

    if (numValue <= 0) {
      return { isValid: false, errorMessage: 'الرجاء إدخال قيمة موجبة', parsedValue: null };
    }

    // التقريب إلى 5 منازل عشرية
    const roundedValue = parseFloat(numValue.toFixed(5));
    return { isValid: true, errorMessage: null, parsedValue: roundedValue };
  }

  /**
   * الحصول على معلومات الشرائح السعرية
   * @param {string} currencyType 
   * @returns {Object}
   */
  getPricingInfo(currencyType) {
    const prices = PRICES[currencyType];
    return {
      tier1Limit: 300,
      tier1Price: prices.tier1,
      tier2Price: prices.tier2,
      currencyName: currencyType === 'new' ? 'ل.س جديدة' : 'ل.س قديمة'
    };
  }
}

export default new ElectricityService();