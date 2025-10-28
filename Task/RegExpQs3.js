function replaceSpacesWithHyphens(text) {
  return text.replace(/\s+/g, '-');
}

// Example usage
const sentence = "Hello My name is Sameer Das";
const result = replaceSpacesWithHyphens(sentence);

console.log(result);
