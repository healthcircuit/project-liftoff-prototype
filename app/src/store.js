// Sample data that changes while the prototype is open. Reloading resets it.
const initial = {
  phone: '4821',
  water: 1500,
  lastDrink: '250 mL · 3:00 pm',
  sleep: '7h 30m',
  bedtime: '10:30 pm',
  notifications: { records: true, replies: true, reminders: false },
}

export const store = structuredClone(initial)

export const resetStore = () => Object.assign(store, structuredClone(initial))

export const litres = (ml) => `${Number((ml / 1000).toFixed(2))} L`

export const minutes = (duration) => {
  const [hours, mins = 0] = duration.match(/\d+/g).map(Number)
  return hours * 60 + mins
}
