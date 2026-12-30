// Rules for the domestic simulation. Keep the API independent of the browser
// controller. The schedule contract test checks every generated route/slot.
const airportHours = new Map([
  ['CGK', 7], ['SUB', 7], ['KNO', 7], ['YIA', 7], ['TJQ', 7], ['BWX', 7], ['PDG', 7], ['MLG', 7], ['PLM', 7], ['SRG', 7],
  ['DPS', 8], ['UPG', 8], ['BPN', 8], ['LBJ', 8], ['LOP', 8], ['WNI', 8], ['MDC', 8],
  ['AMQ', 9], ['SOQ', 9], ['DJJ', 9], ['TTE', 9]
]);
const airlines = new Set(['GA', 'ID', 'QG', 'IU', 'IP', 'QZ']);
const occupied = new Set(['1A', '1F', '2C', '3D', '4B', '5E', '6A', '7F', '8C', '9D']);
const calendar = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit'
});

function validDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
}

function clockMinutes(value) {
  if (typeof value !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return NaN;
  const [hour, minute] = value.split(':').map(Number);
  return hour * 60 + minute;
}

// The return date is a local calendar day at the destination. Derive rollover
// from the actual leg where possible, including bookings saved before the flag.
function arrivalOffset(flight) {
  // Some historical rows contain a date but no flight object at all.
  if (flight === undefined) return 0;
  if (!flight || typeof flight !== 'object' || Array.isArray(flight)) return NaN;
  const { depTime, arrTime, durationMins, arrivalDayOffset } = flight;
  if (arrivalDayOffset !== undefined && ![0, 1].includes(arrivalDayOffset)) return NaN;
  // Older date-only clients do not send the flight clocks or duration.
  if (depTime === undefined && durationMins === undefined && arrTime === undefined) return arrivalDayOffset ?? 0;
  const start = clockMinutes(depTime);
  const end = clockMinutes(arrTime);
  if (!Number.isFinite(start) || (arrTime !== undefined && !Number.isFinite(end))) return NaN;
  if (durationMins === undefined && arrTime === undefined) return arrivalDayOffset ?? 0;
  // Compare clocks in the same zone. A short westbound leg may arrive at
  // an earlier wall-clock time on the same calendar day.
  const zoneChange = airportHours.get(flight.dest?.code) - airportHours.get(flight.origin?.code);
  if (!Number.isFinite(zoneChange)) return NaN;
  const localStart = start + zoneChange * 60;
  let days;
  if (durationMins === undefined) {
    days = Number(end < localStart);
    const elapsed = end + days * 1440 - localStart;
    if (elapsed <= 0 || elapsed >= 1440) return NaN;
  } else {
    if (!Number.isInteger(durationMins) || durationMins <= 0 || durationMins >= 1440) return NaN;
    const arrival = localStart + durationMins;
    if (arrTime !== undefined && end !== arrival % 1440) return NaN;
    days = Math.floor(arrival / 1440);
  }
  return arrivalDayOffset === undefined || arrivalDayOffset === days ? days : NaN;
}

export function validDeparture(booking, date) {
  if (!booking || !validDate(date) || date < calendar.format(new Date())) return false;
  const days = arrivalOffset(booking.flight);
  if (days !== 0 && days !== 1) return false;
  if (booking.tripType === 'oneway') return true;
  return booking.tripType === 'roundtrip' && validDate(booking.returnDate) &&
    Date.parse(booking.returnDate) - Date.parse(date) >= days * 86400000;
}

function validSeats(passengers, seats) {
  if (!Array.isArray(passengers) || !passengers.length || passengers.length > 14 || !Array.isArray(seats)) return false;
  const counts = { Dewasa: 0, Anak: 0, Bayi: 0 };
  for (const passenger of passengers) {
    if (typeof passenger?.name !== 'string' || !passenger.name.trim()) return false;
    const { type = 'Dewasa' } = passenger;
    if (typeof type !== 'string' || !Object.hasOwn(counts, type)) return false;
    counts[type]++;
  }
  if (!counts.Dewasa || counts.Dewasa > 6 || counts.Anak > 4 || counts.Bayi > 4 || counts.Bayi > counts.Dewasa) return false;
  return seats.length === counts.Dewasa + counts.Anak && new Set(seats).size === seats.length &&
    seats.every(code => typeof code === 'string' && /^(?:[1-9]|1[0-2])[A-F]$/.test(code) && !occupied.has(code));
}

export function validBooking(booking) {
  if (!booking || typeof booking !== 'object' || Array.isArray(booking)) return false;
  const { contact, flight, departDate, paxList, seats, totalPaid } = booking;
  const from = flight?.origin?.code, to = flight?.dest?.code;
  return ['name', 'email', 'phone'].every(key => typeof contact?.[key] === 'string' && contact[key].trim()) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email) &&
    airlines.has(flight?.airline?.id) && airportHours.has(from) && airportHours.has(to) && from !== to &&
    validDeparture(booking, departDate) && validSeats(paxList, seats) && Number.isFinite(totalPaid) && totalPaid >= 0;
}
