// const text = "{seat: 4, name: 'Sita'}";
// const ticket = JSON.parse(text);
// console.log(ticket.name);
// SyntaxError: Expected property name or '}' in JSON at position 1 (line 1 column 2)

const text = '{"seat": 4, "name": "Sita"}';
const ticket = JSON.parse(text);
console.log(ticket.name); // Sita
