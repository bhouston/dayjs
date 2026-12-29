// Bulgarian [bg]
import dayjs from 'dayjs'

/**
 * @param {int} n
 * @returns {string}
 * @requires 1 <= n && n <= 366
 * @ensures implies(n % 100 >= 11 && n % 100 <= 19, result === String(n) + "-ти")
 * @ensures implies(n === 1, result === "1-ви")
 */
const ordinal = (n) => {
  const last2Digits = n % 100
  if (last2Digits > 10 && last2Digits < 20) {
    return `${n}-ти`
  }

  const lastDigit = n % 10
  if (lastDigit === 1) {
    return `${n}-ви`
  } else if (lastDigit === 2) {
    return `${n}-ри`
  } else if (lastDigit === 7 || lastDigit === 8) {
    return `${n}-ми`
  }

  return `${n}-ти`
}

const locale = {
  name: 'bg',
  weekdays: 'неделя_понеделник_вторник_сряда_четвъртък_петък_събота'.split('_'),
  weekdaysShort: 'нед_пон_вто_сря_чет_пет_съб'.split('_'),
  weekdaysMin: 'нд_пн_вт_ср_чт_пт_сб'.split('_'),
  months: 'януари_февруари_март_април_май_юни_юли_август_септември_октомври_ноември_декември'.split('_'),
  monthsShort: 'яну_фев_мар_апр_май_юни_юли_авг_сеп_окт_ное_дек'.split('_'),
  weekStart: 1,
  ordinal,
  formats: {
    LT: 'H:mm',
    LTS: 'H:mm:ss',
    L: 'D.MM.YYYY',
    LL: 'D MMMM YYYY',
    LLL: 'D MMMM YYYY H:mm',
    LLLL: 'dddd, D MMMM YYYY H:mm'
  },
  relativeTime: {
    future: 'след %s',
    past: 'преди %s',
    s: 'няколко секунди',
    m: 'минута',
    mm: '%d минути',
    h: 'час',
    hh: '%d часа',
    d: 'ден',
    dd: '%d дена',
    M: 'месец',
    MM: '%d месеца',
    y: 'година',
    yy: '%d години'
  }
}

dayjs.locale(locale, null, true)

export default locale
