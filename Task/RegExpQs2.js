function extractEmails(text) {
  const pattern = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
  return text.match(pattern) || [];
}

// Example paragraph
const paragraph = `
  You can contact us at support@example.com or help123@my-company.org.
  For queries, email manager@domain.co.in or test.email+info@gmail.com!
`;

const emails = extractEmails(paragraph);
console.log("Found email IDs:", emails);
