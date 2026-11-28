import config from '../config'

const whole = new Intl.NumberFormat(config.locale, {
  style: 'currency', currency: config.currency, maximumFractionDigits: 0,
})
const cents = new Intl.NumberFormat(config.locale, {
  style: 'currency', currency: config.currency,
})

export const money = (n) => (Number.isInteger(n) ? whole.format(n) : cents.format(n))
