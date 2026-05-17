console.log("Part1");

// 1. Take an array of numbers and return the sum.
function sumArray(numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4])); // 10


// 2. Take an array of numbers and return the average.
function averageArray(numbers) {
  const sum = sumArray(numbers);
  return sum / numbers.length;
}

console.log(averageArray([2, 4, 6, 8])); // 5


// 3. Take an array of strings and return the longest string.
function longestString(strings) {
  let longest = "";

  for (let str of strings) {
    if (str.length > longest.length) {
      longest = str;
    }
  }

  return longest;
}

console.log(longestString(["cat", "elephant", "dog"])); // elephant


// 4. Take an array of strings, and a number and return an array
// of the strings that are longer than the given number.

function stringsLongerThan(strings, length) {
  return strings.filter(str => str.length > length);
}

// My own example instead of the one from the instructions
console.log(
  stringsLongerThan(
    ["banana", "car", "notebook", "pen", "watermelon"],
    5
  )
);
// ["banana", "notebook", "watermelon"]


// 5. Take a number n, and print every number between 1 and n
// without using loops. Use recursion.

function printNumbers(n, current = 1) {
  if (current > n) {
    return;
  }

  console.log(current);
  printNumbers(n, current + 1);
}

printNumbers(5);

console.log("Part2");

// Part2
const people = [
  { id: "42", name: "Bruce", occupation: "Knight", age: "41" },
  { id: "48", name: "Barry", occupation: "Runner", age: "25" },
  { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
  { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
  { id: "7", name: "Bilbo", occupation: "None", age: "111" }
];


// 1. Sort the array by age
const sortedByAge = people.sort((a, b) => a.age - b.age);

console.log("Sorted by age:");
console.log(sortedByAge);


// 2. Filter the array to remove entries with an age greater than 50
const underFifty = people.filter(person => person.age <= 50);

console.log("Age 50 or younger:");
console.log(underFifty);


// 3. Change "occupation" to "job" and increase age by 1
const updatedPeople = people.map(person => {
  return {
    id: person.id,
    name: person.name,
    job: person.occupation,
    age: Number(person.age) + 1
  };
});

console.log("Updated people:");
console.log(updatedPeople);


// 4. Use reduce to calculate the sum of the ages
const totalAge = people.reduce((total, person) => {
  return total + Number(person.age);
}, 0);

console.log("Total age:");
console.log(totalAge);


// 5. Calculate the average age
const averageAge = totalAge / people.length;

console.log("Average age:");
console.log(averageAge);


console.log("Part3");

// Part3

// 1. Increment the age field of the original object
function incrementAge(person) {

  // If age does not exist, create it and set to 0
  if (person.age === undefined) {
    person.age = 0;
  }

  // Increase age by 1
  person.age++;

  // Add/update updated_at field
  person.updated_at = new Date();

  return person;
}

const person1 = {
  name: "Alice",
  age: 24
};

console.log(incrementAge(person1));


// 2. Make a copy of the object and increment the copy's age
function incrementAgeCopy(person) {

  // Create a copy of the object
  const copiedPerson = {
    ...person
  };

  // If age does not exist, create it and set to 0
  if (copiedPerson.age === undefined) {
    copiedPerson.age = 0;
  }

  // Increase age by 1
  copiedPerson.age++;

  // Add/update updated_at field
  copiedPerson.updated_at = new Date();

  return copiedPerson;
}

const person2 = {
  name: "Mark",
  age: 30
};

const updatedCopy = incrementAgeCopy(person2);

console.log("Original object:");
console.log(person2);

console.log("Copied and updated object:");
console.log(updatedCopy);


// Thought Experiment:
// If we modify the Date object inside the copied object using
// methods like setTime(), it could also affect the original
// object if both objects reference the same Date object.
//
// To avoid this, create a completely new Date object:

const safeCopy = {
  ...person2,
  updated_at: new Date()
};

console.log(safeCopy);