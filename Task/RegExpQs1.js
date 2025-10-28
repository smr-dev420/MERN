function validateUsername(username) {
  const pattern = /^[A-Za-z0-9]{5,12}$/;
  return pattern.test(username);
}
const usernames = ["sameer123", "abc", "sameer_das", "SameerDas123",];

usernames.forEach(u => {
  console.log(`${u}: ${validateUsername(u) ? "Valid" : "Invalid"}`);
});
