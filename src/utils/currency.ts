/**
 * Get the user's system locale
 */
export const getSystemLocale = (): string => {
  try {
    const navLang = typeof navigator !== 'undefined' && navigator.language ? navigator.language : 'en-US';
    
    if (typeof Intl !== 'undefined') {
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      const baseLang = navLang.split('-')[0] || 'en';
      
      // Override region based on timezone for more accurate local formatting
      if (timeZone.includes('Kolkata') || timeZone.includes('Calcutta')) return `${baseLang}-IN`;
      if (timeZone.includes('London')) return `${baseLang}-GB`;
      if (timeZone.includes('Australia') || timeZone.includes('Sydney') || timeZone.includes('Melbourne')) return `${baseLang}-AU`;
      if (timeZone.includes('Toronto') || timeZone.includes('Vancouver') || timeZone.includes('Montreal')) return `${baseLang}-CA`;
      if (timeZone.includes('Tokyo')) return `${baseLang}-JP`;
      if (timeZone.includes('Shanghai') || timeZone.includes('Beijing')) return `${baseLang}-CN`;
      if (timeZone.includes('Berlin')) return `${baseLang}-DE`;
      if (timeZone.includes('Paris')) return `${baseLang}-FR`;
      if (timeZone.includes('Madrid')) return `${baseLang}-ES`;
      if (timeZone.includes('Rome')) return `${baseLang}-IT`;
      if (timeZone.includes('Singapore')) return `${baseLang}-SG`;
      if (timeZone.includes('Auckland')) return `${baseLang}-NZ`;
      if (timeZone.includes('Johannesburg')) return `${baseLang}-ZA`;
      if (timeZone.includes('New_York') || timeZone.includes('Chicago') || timeZone.includes('Los_Angeles') || timeZone.includes('Denver')) return `${baseLang}-US`;
    }

    return navLang;
  } catch {
    return 'en-US';
  }
};

/**
 * Get the currency code from the system locale
 */
export const getCurrencyFromLocale = (locale: string = getSystemLocale()): string => {
  console.log(locale);
  try {
    const countryCurrencyMap: Record<string, string> = {
      US: 'USD', GB: 'GBP', CA: 'CAD', AU: 'AUD', IN: 'INR',
      DE: 'EUR', FR: 'EUR', IT: 'EUR', ES: 'EUR', NL: 'EUR',
      AT: 'EUR', BE: 'EUR', PT: 'EUR', GR: 'EUR', FI: 'EUR', IE: 'EUR',
      JP: 'JPY', CN: 'CNY', TW: 'TWD', RU: 'RUB', BR: 'BRL',
      MX: 'MXN', KR: 'KRW', ZA: 'ZAR', SG: 'SGD', CH: 'CHF',
      SE: 'SEK', NO: 'NOK', NZ: 'NZD',
    };

    // 1. Try passing locale's country
    const region = locale.split('-')[1]?.toUpperCase();
    if (region && countryCurrencyMap[region]) {
      return countryCurrencyMap[region];
    }

    // 2. Fallback to all user preferred languages
    if (typeof navigator !== 'undefined' && navigator.languages) {
      for (const lang of navigator.languages) {
        const langRegion = lang.split('-')[1]?.toUpperCase();
        if (langRegion && countryCurrencyMap[langRegion]) {
          return countryCurrencyMap[langRegion];
        }
      }
    }

    // 3. Fallback to location based via API Timezone
    if (typeof Intl !== 'undefined') {
      const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (timeZone.includes('Kolkata')) return 'INR';
      if (timeZone.includes('London')) return 'GBP';
      if (timeZone.includes('Europe/')) return 'EUR';
      if (timeZone.includes('Sydney') || timeZone.includes('Melbourne')) return 'AUD';
      if (timeZone.includes('Tokyo')) return 'JPY';
      if (timeZone.includes('Shanghai')) return 'CNY';
    }

    return 'USD';
  } catch {
    return 'USD';
  }
};

/**
 * Format amount as currency based on system locale
 */
export const formatCurrency = (amount: number, locale: string = getSystemLocale()): string => {
  try {
    const currency = getCurrencyFromLocale(locale);
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 20,
    }).format(amount);
  } catch {
    return `$${amount.toFixed(2)}`;
  }
};

/**
 * Get currency symbol based on system locale
 */
export const getCurrencySymbol = (locale: string = getSystemLocale()): string => {
  try {
    const currency = getCurrencyFromLocale(locale);
    const formatter = new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
    });

    // Format 0 to get the currency symbol
    const parts = formatter.formatToParts(0);
    const currencyPart = parts.find((part) => part.type === 'currency');

    return currencyPart?.value || '$';
  } catch {
    return '$';
  }
};
