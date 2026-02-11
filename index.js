const questionOne = prompt(`Which is healthier to drink?
    [1] Gasoline
    [2] Water
    `);

const answersOne = Number(questionOne);

if (Number.isNaN(answersOne)) {
  alert("You must enter a number.");
} else if (answersOne < 1 || answersOne > 2) {
  alert("Your number must be 1 or 2.");
}if (answersOne === '2') {
    quizScore += 1;
}

const questionTwo = prompt(`How many thumbs do most people have?
    [1] Seven
    [2] Two
    `);

const answersTwo = Number(questionTwo);

if (Number.isNaN(answersTwo)) {
  alert("You must enter a number.");
} else if (answersTwo < 1 || answersTwo > 2) {
  alert("Your number must be 1 or 2.");
}

const questionThree = prompt(`How many doors does a coupe have?
    [1] Eight
    [2] Two
    `);

const answersThree = Number(questionThree);

if (Number.isNaN(answersThree)) {
  alert("You must enter a number.");
} else if (answersThree < 1 || answersThree > 2) {
  alert("Your number must be 1 or 2.");
}


let score = 