// Russian [ru]
import dayjs from 'dayjs'

const monthFormat = 'января_февраля_марта_апреля_мая_июня_июля_августа_сентября_октября_ноября_декабря'.split('_')
const monthStandalone = 'январь_февраль_март_апрель_май_июнь_июль_август_сентябрь_октябрь_ноябрь_декабрь'.split('_')

const monthShortFormat = 'янв._февр._мар._апр._мая_июня_июля_авг._сент._окт._нояб._дек.'.split('_')
const monthShortStandalone = 'янв._февр._март_апр._май_июнь_июль_авг._сент._окт._нояб._дек.'.split('_')

const MONTHS_IN_FORMAT = /D[oD]?(\[[^[\]]*\]|\s)+MMMM?/

/**
 * @param {string} word
 * @param {int} num
 * @returns {string}
 * @requires word.split("_").length === 3 && num >= 0
 * @ensures implies(num % 10 === 1 && num % 100 !== 11, result === word.split("_")[0])
 * @ensures implies(num % 10 >= 2 && num % 10 <= 4 && (num % 100 < 10 || num % 100 >= 20), result === word.split("_")[1])
 * @ensures implies(11 <= num % 100 && num % 100 <= 14, result === word.split("_")[2])
 */
function plural(word, num) {
  const forms = word.split('_')
  return num % 10 === 1 && num % 100 !== 11 ? forms[0] : (num % 10 >= 2 && num % 10 <= 4 && (num % 100 < 10 || num % 100 >= 20) ? forms[1] : forms[2]) // eslint-disable-line
}
/**
 * @param {int} number
 * @param {boolean} withoutSuffix
 * @param {"m" | "mm" | "hh" | "dd" | "MM" | "yy"} key
 * @returns {string}
 * @requires number >= 0
 * @ensures implies(key === "mm" && 11 <= number % 100 && number % 100 <= 14, result === String(number) + " минут")
 * @ensures implies(key === "yy" && number % 10 === 1 && number % 100 !== 11, result === String(number) + " год")
 */
function relativeTimeWithPlural(number, withoutSuffix, key) {
  const format = {
    mm: withoutSuffix ? 'минута_минуты_минут' : 'минуту_минуты_минут',
    hh: 'час_часа_часов',
    dd: 'день_дня_дней',
    MM: 'месяц_месяца_месяцев',
    yy: 'год_года_лет'
  }
  if (key === 'm') {
    return withoutSuffix ? 'минута' : 'минуту'
  }

  return `${number} ${plural(format[key], +number)}`
}
const months = (dayjsInstance, format) => {
  if (MONTHS_IN_FORMAT.test(format)) {
    return monthFormat[dayjsInstance.month()]
  }
  return monthStandalone[dayjsInstance.month()]
}
months.s = monthStandalone
months.f = monthFormat

const monthsShort = (dayjsInstance, format) => {
  if (MONTHS_IN_FORMAT.test(format)) {
    return monthShortFormat[dayjsInstance.month()]
  }
  return monthShortStandalone[dayjsInstance.month()]
}
monthsShort.s = monthShortStandalone
monthsShort.f = monthShortFormat

/**
 * @param {int} hour
 * @returns {string}
 * @requires 0 <= hour && hour <= 23
 * @ensures implies(12 <= hour && hour < 17, result === "дня")
 * @ensures implies(hour < 4, result === "ночи")
 */
const meridiem = (hour) => {
  if (hour < 4) {
    return 'ночи'
  } else if (hour < 12) {
    return 'утра'
  } else if (hour < 17) {
    return 'дня'
  }
  return 'вечера'
}

const locale = {
  name: 'ru',
  weekdays: 'воскресенье_понедельник_вторник_среда_четверг_пятница_суббота'.split('_'),
  weekdaysShort: 'вск_пнд_втр_срд_чтв_птн_сбт'.split('_'),
  weekdaysMin: 'вс_пн_вт_ср_чт_пт_сб'.split('_'),
  months,
  monthsShort,
  weekStart: 1,
  yearStart: 4,
  formats: {
    LT: 'H:mm',
    LTS: 'H:mm:ss',
    L: 'DD.MM.YYYY',
    LL: 'D MMMM YYYY г.',
    LLL: 'D MMMM YYYY г., H:mm',
    LLLL: 'dddd, D MMMM YYYY г., H:mm'
  },
  relativeTime: {
    future: 'через %s',
    past: '%s назад',
    s: 'несколько секунд',
    m: relativeTimeWithPlural,
    mm: relativeTimeWithPlural,
    h: 'час',
    hh: relativeTimeWithPlural,
    d: 'день',
    dd: relativeTimeWithPlural,
    M: 'месяц',
    MM: relativeTimeWithPlural,
    y: 'год',
    yy: relativeTimeWithPlural
  },
  ordinal: n => n,
  meridiem
}

dayjs.locale(locale, null, true)

export default locale

