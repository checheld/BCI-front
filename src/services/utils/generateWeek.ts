import { startOfWeek, eachDayOfInterval } from 'date-fns'

function handleGenerateWeek(baseDate: Date = new Date()) {
  const startOfTheWeek = startOfWeek(baseDate, { weekStartsOn: 1 }) // Monday as the start of the week (0 for Sunday)
  const endOfTheWeek = new Date(
    startOfTheWeek.getFullYear(),
    startOfTheWeek.getMonth(),
    startOfTheWeek.getDate() + 6
  ) // Add 6 days to get to the end of the week

  return eachDayOfInterval({ start: startOfTheWeek, end: endOfTheWeek })
}

export default handleGenerateWeek
