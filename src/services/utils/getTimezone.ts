import { differenceInMilliseconds } from 'date-fns'
import { fromZonedTime } from 'date-fns-tz'

function getTimezoneInHours(name: string) {
  const timezoneDate = fromZonedTime(new Date(), name)
  const diff = differenceInMilliseconds(new Date(), timezoneDate) / (1000 * 60 * 60)

  return Math.ceil(diff)
}

export default getTimezoneInHours
