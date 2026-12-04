const addressLat = 13;
const addressLong = 8;
const positionLat = 1;
const positionLong = 2;

const calculateDistance = Math.sqrt((addressLat - positionLat) ** 2 + (addressLong - positionLong) ** 2);
console.log(`Distance: ${calculateDistance}`);