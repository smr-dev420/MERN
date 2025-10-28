const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter a word: ", (word) => {
    let count = 0;
    for (let i = 0; i < word.length; i++) {
        let ch = word[i].toLowerCase();
        if ("aeiou".includes(ch)) {
            count++;
        }
    }
    console.log("Number of vowels in the word: " + count);
    readline.close();
});
