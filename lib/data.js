export const WA = '6281338963668';
// One size rule per photo, taken from the largest place it appears, so a photo used in
// several sections is downloaded once. Files are public/img/<name>-<width>.webp.
const WIDE = [1000, 1440], SMALL = [600, 1000];
const PHOTO = {
  stage: [58, WIDE], tacos: [58, WIDE], bar: [58, WIDE], night: [58, WIDE],
  music: [54, WIDE], couple: [54, WIDE], share: [54, WIDE], friends: [54, [600, 855]],
  crowd: [48, WIDE], reading: [48, WIDE], room: [48, WIDE],
  garden: [34, SMALL], corner: [24, SMALL], hand: [30, SMALL], breakfast: [26, SMALL], table: [26, SMALL], drinks: [26, SMALL],
};
export const set = (k) => {
  const [vw, widths] = PHOTO[k], file = (w) => `/img/${k}-${w}.webp`;
  return { src: file(widths[0]), srcSet: widths.map((w) => `${file(w)} ${w}w`).join(', '), sizes: `(max-width:899px) 80vw, ${vw}vw` };
};
export const NAV = [['House', 'house'], ['Kitchen', 'kitchen'], ['All day', 'allday'], ['Evenings', 'evenings'], ['Visit', 'visit']];
export const HERO = [['stage', .5, .42, 'A performer at the microphone in front of the lit arch, guests at round tables'], ['tacos', .5, .45, 'Tacos, limes and salsas on wooden boards, seen from above'], ['bar', .5, .45, 'The bar by day with wooden stools and a frangipani tree'], ['night', .5, .4, 'Guests talking under woven lamps at night']];
export const HOUSE = [
  ['Garden seats', ['garden', 'corner', 'bar']], ['Wi-Fi and plugs', ['bar', 'garden', 'corner']], ['Live sound', ['room', 'music', 'stage']],
  ['Stage and cinema', ['stage', 'crowd', 'reading']], ['Kids and pets', ['couple', 'friends', 'share']]];
export const ALT = { garden: 'Pink cushions on a garden bench under a glass roof', corner: 'Corner seats beside the pierced brick wall', bar: 'The bar by day', room: 'Round tables set up beside the stage', music: 'Musicians playing beneath Balinese paintings', stage: 'A performer at the microphone', crowd: 'A full room listening from the cushions', reading: 'A performer speaking to a seated audience', couple: 'A couple sharing food on the floor rug', friends: 'Friends sharing a plate', share: 'Hands reaching for a shared platter' };
export const DISHES = [
  ['rendang', 'Mushroom rendang taco', 'Our signature taco: mushrooms cooked like beef rendang, topped with roasted pineapple. One for 35K, three for 90K. A corn or coconut tortilla adds 5K.'],
  ['aguachile', 'Aguachile taco', 'Fresh local tuna cooked in lime on a crispy corn tortilla, with fresh green salsa and cucumber. One for 35K, three for 90K.'],
  ['burrito', 'Banana leaf burrito', 'The vegan one: steamed potato and pan-fried tofu in a tangy barbecue sauce, rolled up and wrapped in banana leaf. 75K.'],
  ['chilaquiles', 'Chilaquiles rojos', 'Eggs on corn chips swimming in a spicy red sauce, with sour cream, feta and raw onion. On the breakfast menu for 75K.']];
export const CARDS = [
  ['breakfast', 'Breakfast', 'Eggs, bowls and pastries from 35K', ['Huevos rancheros, 75K', 'Chilaquiles rojos, 75K', 'Radiant pink smoothie bowl, 65K', 'Almond croissant, 40K'], 'Savoury plates are 75K, sweet bowls 65K.', 'Breakfast table'],
  ['table', 'Lunch special', 'Three tacos and a drink, 99K', ['Aguachile tuna, cajun chicken, baja prawn or battered cauliflower', 'Agua de jamaica or agua de pepino'], 'Served 12 to 4 pm. 16% tax and service not included.', 'Lunch special'],
  ['share', 'To share', 'A platter for two or three, from 230K', ['Meat lovers, 280K', 'Vegetarian, 230K'], 'With ceviche, guacamole, salsas and six tortillas: flour, corn and coconut.', 'Sharing platter'],
  ['drinks', 'Drinks', 'Agua fresca, coffee and cocktails from 25K', ['Arak cocktails, 65K', 'Premium spirits, 110K', 'Wine by the glass, 90K', 'Kombucha, 35K'], 'Agua de jamaica is hibiscus, 25K.', 'Drinks']];
export const NIGHTS = [
  ['Live music', '#B97576', 'music', 'Tuesday, Wednesday and Saturday, 7 to 10 pm', 'Acoustic sets, ethno fusion and open stage nights, played on the carpet between the tables.', 'Live music night'],
  ['Movie night', '#A56EAE', 'crowd', 'Monday and Friday, 6 to 9 pm', 'Soulbright movie night: a film or documentary with dinner, then a conversation about it. Come, watch, learn and discuss.', 'Soulbright movie night'],
  ['Improv', '#7499B6', 'reading', 'Monday, 11 am to 1 pm, and Thursday, 4 to 6 pm', 'Simple, fun games that get everyone laughing within minutes. Beginners are welcome and no acting experience is needed.', 'Improv theatre'],
  ['Circles and workshops', '#8FA653', 'room', 'Wednesday, Friday and Saturday, by day', 'Free voices singing circle, Wednesday 10 am. Morning movement, Friday 8 am. Human play, Friday 10:30 am and Saturday 2 pm.', 'Circle or workshop']];
export const GUESTS = [
  ['Andrew Dunn', 'Food is fresh, tasty mexican with a Bali twist. DELICIOUS. Sri was so helpful - serving us the food and teaching us some basic Balinese!', '', 'couple'],
  ['Unwritten', 'When I’m missing CDMX, I come here for the chicken chilaquiles and jamaica agua fresca… everyone is always kind. I always end up back here every few months', '', 'friends'],
  ['Martyn Collins', 'Really lovely atmosphere, very friendly and professional staff. Food was excellent too!', '', 'night'],
  ['Raúl Gonzalez Palacios', 'Buen sitio para disfrutar de comida mexicana en Ubud.', 'A good place to enjoy Mexican food in Ubud.', 'share'],
  ['Jasmin Schumacher', 'Sehr kinderfreundlich, gute Musik und leckeres Essen.', 'Very child friendly, good music and delicious food.', 'music']];
