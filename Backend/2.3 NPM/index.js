import generateName from 'sillyName';
import { randomSuperhero } from "superheroes";

// var generateName = require('sillyName');
var sillyName = generateName();
console.log(`My name is ${sillyName}.`);

const name = randomSuperhero();
console.log(`I am ${name}!`);