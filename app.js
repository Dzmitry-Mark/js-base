const hasLicence = true;
const age = 19;
const isDrunk = false;

const canDriveStr = age >= 18 && hasLicence && !isDrunk ? 'может' : 'не может';
console.log(canDriveStr);