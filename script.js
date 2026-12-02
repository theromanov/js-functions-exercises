"use strict";

// Task 1. Convert Minutes into Hours and Minutes
// Create a function that takes an integer number of minutes and returns a formatted string. If the argument is not a number, is a decimal number, or is negative, return an error message.

function getTimeFromMinutes(minutes) {
  if (
    typeof minutes !== "number" ||
    !Number.isInteger(minutes) ||
    minutes < 0 ||
    minutes > 600
  ) {
    return "Error, please check the data";
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  let hoursText = "hours";

  if (hours === 1) {
    hoursText = "hour";
  } else if (hours >= 2 && hours <= 4) {
    hoursText = "hours";
  }

  return `It's ${hours} ${hoursText} and ${remainingMinutes} minutes`;
}
// -----------------------------------------------------------------------------------

// Task 2. Find the Maximum Number
// Write a function that takes four numbers and returns the largest one. If one of the arguments is not a number or fewer than four arguments are provided, return 0. Decimal numbers are allowed.

function findMaxNumber(a, b, c, d) {
  if (arguments.length < 4) {
    return 0;
  }

  const numbers = [a, b, c, d];

  if (!numbers.every((num) => typeof num === "number" && !Number.isNaN(num))) {
    return 0;
  }

  return Math.max(...numbers);
}
