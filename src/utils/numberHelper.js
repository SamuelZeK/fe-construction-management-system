import { toTitleCase, toLowerFirst } from "./stringHelper.js";
const ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
];
const TENS = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
];
const TEENS = [
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];
const NUMBER_SUFFIX = [
  "",
  "thousand",
  "million",
  "billion",
  "trillion",
  "quadrillion",
  "quintillion",
  "sextillion",
  "septillion",
  "octillion",
  "nonillion",
  "decillion",
  "undecillion",
  "dodecillion",
  "tredecillion",
  "quatturodecillion",
  "quindecillion",
  "sexdecillion",
  "septendecillion",
  "octodecillion",
  "novemdecillion",
  "vigintillion",
];
function notationToNumeration(number) {
  const numArray = numToArray(number);
  const numGroupArray = [];
  const numStringArray = [];
  const j = Math.floor(numArray.length / 3);
  const mst = numArray.slice(0, numArray.length - j * 3);
  const mstString =
    notationToNumeration3(parseInt(mst.join("")) || 0) +
    toTitleCase(NUMBER_SUFFIX[j]);
  if (j == 0) return mstString;
  for (let i = 0; i < j; i++) {
    let num =
      numArray[numArray.length - 1 - i * 3] +
      numArray[numArray.length - 2 - i * 3] * 10 +
      numArray[numArray.length - 3 - i * 3] * 100;
    numGroupArray.push(num);
    numStringArray.push(
      notationToNumeration3(num) + toTitleCase(NUMBER_SUFFIX[i]),
    );
  }
  numStringArray.push(mstString);
  numGroupArray.push(mst.length);
  return numStringArray
    .map((string, ind) => string.repeat(Boolean(numGroupArray[ind])))
    .toReversed()
    .join("")
    .replace(/\w/, (char) => char.toLowerCase());
}

function notationToNumeration3(number) {
  const numArray = numToArray(number).toReversed();
  const numStringArray = [];
  switch (numArray.length) {
    case 1:
      numStringArray.push(toTitleCase(ONES[numArray[0]]));
      break;
    case 2:
      if (numArray[1] == 1) {
        numStringArray.push(toTitleCase(TEENS[numArray[0]]));
      } else {
        numStringArray.push(toTitleCase(ONES[numArray[0]]));
        numStringArray.push(toTitleCase(TENS[numArray[1]]));
      }
      break;
    case 3:
      if (numArray[1] == 1) {
        numStringArray.push(toTitleCase(TEENS[numArray[0]]));
      } else {
        numStringArray.push(toTitleCase(ONES[numArray[0]]));
        numStringArray.push(toTitleCase(TENS[numArray[1]]));
      }
      numStringArray.push(toTitleCase(ONES[numArray[2]]) + "Hundred");
  }
  let numeration = numStringArray
    .map((string, ind) => string.repeat(Boolean(numArray[ind])))
    .toReversed()
    .join("");
  return numeration || "0";
}

function numToArray(number) {
  const numArray = [];
  do {
    numArray.push(number % 10);
    // console.log(numArray);
    number = Math.floor(number / 10);
    // console.log(number);
  } while (number);
  return numArray.toReversed();
}

function NumberClass(ranges) {
  return (NumberClass = {
    ...ranges.reduce((target, range) => {
      if (typeof range == "number")
        return { [notationToNumeration(range)]: { min: range, max: range } };
      return {
        [`${notationToNumeration(range[0])}To${toLowerFirst(notationToNumeration(range[1]))}`]:
          { min: range[0], max: range[1] },
      };
    }, {}),
  });
  //     zero: { min: 0, max: 0 },
  //     one: { min: 1, max: 1 },
  //     two: { min: 2, max: 2 },
  //     more: { min: 3, max: Number.INFINITY },
  //     of(num) {
  //       switch (num) {
  //         case 0:
  //         case 1:
  //         case 2:
  //         default:
  //       }
  //     },
  //   };
  return;
}

export { notationToNumeration3, notationToNumeration, numToArray, NumberClass };
