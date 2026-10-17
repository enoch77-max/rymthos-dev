import { useEffect, useState } from 'react';
import { checkRemoteIsBangladesh, detectIsBangladesh } from '../lib/geo';
import type { Currency } from '../types';

export function useCurrency() {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('rymthos_currency');
        if (saved === 'USD' || saved === 'BDT') return saved;
      } catch {
        // ignore
      }
      return detectIsBangladesh() ? 'BDT' : 'USD';
    }
    return 'USD';
  });

  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem('rymthos_currency', c);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    try {
      const saved = localStorage.getItem('rymthos_currency');
      if (!saved && currency !== 'BDT') {
        checkRemoteIsBangladesh().then((isBD) => {
          if (isBD) {
            setCurrencyState('BDT');
          }
        });
      }
    } catch {
      // ignore
    }
  }, []);

  return { currency, setCurrency };
}
