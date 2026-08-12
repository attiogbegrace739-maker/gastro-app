export const dayNames = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

export const isRestaurantOpen = (hours) => {
  if (!hours || hours.length === 0) return null; // pas d'horaires définis

  const now = new Date();
  const currentDay = (now.getDay() + 6) % 7; // convertit dimanche=0 en lundi=0
  const currentTime = now.getHours() * 60 + now.getMinutes();

  const todayHours = hours.find((h) => h.day_of_week === currentDay);

  if (!todayHours || todayHours.is_closed || !todayHours.open_time || !todayHours.close_time) {
    return false;
  }

  const [openH, openM] = todayHours.open_time.split(':').map(Number);
  const [closeH, closeM] = todayHours.close_time.split(':').map(Number);
  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  if (closeMinutes < openMinutes) {
    // horaire qui passe minuit (ex: 18:00 - 02:00)
    return currentTime >= openMinutes || currentTime < closeMinutes;
  }

  return currentTime >= openMinutes && currentTime < closeMinutes;
};