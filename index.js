"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function filterPersons(persons, personType, criteria) {
    return persons.filter(person => {
        if (personType === 'user') {
            return person.type === 'user' && Object.keys(criteria).every(key => person[key] === criteria[key]);
        }
        else {
            return person.type === 'admin' && Object.keys(criteria).every(key => person[key] === criteria[key]);
        }
    });
}
const usersAndAdmins = [
    { type: 'user', name: 'Maximus Udeh', age: 25, occupation: 'Footballer' },
    { type: 'admin', name: 'Okenwa Emmanuel', age: 22, role: 'Administrator' },
    { type: 'user', name: 'Onyia Chimaobi', age: 23, occupation: 'Astronaut' },
    { type: 'admin', name: 'Bruce Wayne', age: 44, role: 'World saver' },
];
const users = filterPersons(usersAndAdmins, 'user', { name: 'Maximus Udeh' });
console.log('Users:', users);
const admins = filterPersons(usersAndAdmins, 'admin', { name: 'Okenwa Emmanuel' });
console.log('Admin:', admins);
//# sourceMappingURL=index.js.map