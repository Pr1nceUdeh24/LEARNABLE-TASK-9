interface User {
type: 'user';
name: string;
age: number;
occupation:string
}

interface Admin {
type: 'admin';
name: string;
age: number;
role: string;
}

function filterPersons(persons: (User | Admin)[], personType: 'user', criteria: Partial<Omit<User, 'type'>>): User[];
function filterPersons(persons: (User | Admin)[], personType: 'admin', criteria: Partial<Omit<Admin, 'type'>>): Admin[];

function filterPersons(persons: (User | Admin)[], personType: 'user' | 'admin', criteria: any): (User | Admin)[] {
return persons.filter(person => {
if (personType === 'user') {
return person.type === 'user' && Object.keys(criteria).every(key =>
(person as User)[key as keyof User] === criteria[key]
);
} else {
return person.type === 'admin' && Object.keys(criteria).every(key =>
(person as Admin)[key as keyof Admin] === criteria[key]
);
}
})
}

const usersAndAdmins = [
{ type: 'user' as const, name:'Maximus Udeh', age: 25, occupation:'Footballer' },
{ type: 'admin' as const, name:'Okenwa Emmanuel', age: 22, role:'Administrator' },
{ type: 'user' as const, name:'Onyia Chimaobi', age: 23, occupation:'Astronaut' },
{ type: 'admin' as const, name:'Bruce Wayne', age: 44, role:'World saver' },
]

const users = filterPersons(usersAndAdmins, 'user', {name: 'Maximus Udeh'});
console.log('Users:', users);

const admins = filterPersons(usersAndAdmins, 'admin', {name: 'Okenwa Emmanuel'});
console.log('Admin:', admins);


