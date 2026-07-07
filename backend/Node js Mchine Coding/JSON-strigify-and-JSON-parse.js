const user = {
  name: "Raunak",
  age: 22
};

const jsonString = JSON.stringify(user);
console.log(jsonString); // {"name":"Raunak","age":22}

//JSON.stringify() converts a JavaScript object → into a JSON string

/// converting json string back to object
const obj = JSON.parse('{"name":"Raunak"}');
console.log(obj.name); // Raunak
