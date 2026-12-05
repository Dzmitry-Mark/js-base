const isAdmin = true;
const canWrite = true;

console.log(`Can write system file: ${isAdmin && canWrite}`);
console.log(`Can write file: ${isAdmin || canWrite}`);
console.log(`!Admin: ${!isAdmin}`);

const isEdited = true;
const isSuperAdmin = true;

console.log(`File: ${isAdmin && canWrite && (isEdited || isSuperAdmin)}`);

const number = 22;
if (number === 22 || number === -8) {
    console.log('Success');
}