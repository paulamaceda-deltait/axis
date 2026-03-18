/**
 * Formatea un numero como moneda en formato argentino.
 */
export function formatCurrency(value: number, currency: string = 'ARS'): string {
  const fixed = value.toFixed(2);
  const [integerPart, decimalPart] = fixed.split('.');

  const symbolMap: Record<string, string> = {
    ARS: '$',
    USD: 'US$',
    EUR: 'EUR ',
  };

  return `${symbolMap[currency] ?? `${currency} `}${integerPart},${decimalPart}`;
}
