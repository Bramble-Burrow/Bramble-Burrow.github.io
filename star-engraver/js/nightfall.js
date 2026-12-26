// Sunset and sunrise where the visitor is (lib/theme/nightfall.dart), worked
// out from the main city of the browser's time zone. Nothing is asked and
// nothing leaves the page. Estimates, usually within the hour.

const RAD = Math.PI / 180;

/** The sun's height in degrees at `date`, seen from `lat`, `lon`. */
function altitude(date, lat, lon) {
  const n = date / 86400000 - 10957.5;
  const mean = 280.46 + 0.9856474 * n;
  const anomaly = (357.528 + 0.9856003 * n) * RAD;
  const along = (mean + 1.915 * Math.sin(anomaly) + 0.02 * Math.sin(2 * anomaly)) * RAD;
  const tilt = (23.439 - 0.0000004 * n) * RAD;
  const ascension = Math.atan2(Math.cos(tilt) * Math.sin(along), Math.cos(along));
  const declination = Math.asin(Math.sin(tilt) * Math.sin(along));
  const sidereal = (280.46062 + 360.98564737 * n + lon) * RAD;
  return Math.asin(Math.sin(lat * RAD) * Math.sin(declination)
    + Math.cos(lat * RAD) * Math.cos(declination) * Math.cos(sidereal - ascension)) / RAD;
}

/**
 * Takes the cities of the time zones ({zone: [latitude, longitude]}); returns
 * a test of whether the sun is down at a date. A zone it doesn't know gets a
 * place at a middle latitude whose noon fits the clock.
 */
export function nightfall(places) {
  let zone = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  } catch { /* An old browser: the clock alone. */ }
  const [lat, lon] = places[zone] ?? [40, -new Date().getTimezoneOffset() / 4];
  return (date) => altitude(date, lat, lon) < -0.833;
}
