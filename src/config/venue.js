const ADDRESS = 'Vadakkenecholi House, Rampoyil, Madavoor, Kozhikode, Kerala, India'
const EXACT_COORDS = '11.3555526,75.8706949'
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${EXACT_COORDS}`

export const VENUE = {
  name: 'Vadakkenecholi House',
  line1: 'Rampoyil, Madavoor',
  city: 'Kozhikode, Kerala, India',
  mapsUrl: MAPS_LINK,
  calUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent('Muhammed Sinan & Nasleena Nasrin Wedding')}` +
    '&dates=20261205T073000Z%2F20261205T113000Z' +
    `&details=${encodeURIComponent(`Wedding Ceremony at ${ADDRESS}\nExact Pin: ${MAPS_LINK}`)}` +
    `&location=${encodeURIComponent(`${ADDRESS} (${EXACT_COORDS})`)}`,
}
