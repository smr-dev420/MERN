const str = "SAMEER";
const vowels = "aeiouAEIOU";
let rest = [];

for (let i = 0; i < str.length; i++) {
  if (!vowels.includes(str[i]) && str[i] !== " ") {
    rest.push(str[i]);
  }
}

console.log("Original String:", str);
console.log("Non-vowel letters:", rest);