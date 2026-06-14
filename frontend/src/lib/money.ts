export const toMinor = (major: number) => Math.round(major * 100)
export const toMajor = (minor: number) => minor / 100

export const formatMoney = (minor: number, currency = 'MNT') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(toMajor(minor))