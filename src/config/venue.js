const ADDRESS = 'Vadakkenecholi House, Rampoyil, Madavoor, Kozhikode, Kerala, India'
const MAPS_LINK = 'https://maps.app.goo.gl/QbS1v92PhDoGWPLM6?g_st=ac'

export const VENUE = {
  name: 'Vadakkenecholi House',
  line1: 'Rampoyil, Madavoor',
  city: 'Kozhikode, Kerala, India',
  mapsUrl: MAPS_LINK,
  calUrl:
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent('Muhammed Sinan & Nasleena Nasrin Wedding')}` +
    '&dates=20261205T073000Z%2F20261205T113000Z' +
    `&details=${encodeURIComponent(`Wedding Ceremony at ${ADDRESS}\nDirections: ${MAPS_LINK}`)}` +
    `&location=${encodeURIComponent(ADDRESS)}`,
}
