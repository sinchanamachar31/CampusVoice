import { studentsDB } from "../data/studentsDB";

export function validateStudent(usn, email) {
  const domain = "@jnnce.ac.in";

  const usnPattern = /^4JN[A-Z0-9]+$/;

  if (!usnPattern.test(usn)) {
    return "Invalid USN format";
  }

  if (!email.endsWith(domain)) {
    return "Use official college email";
  }

  if (email.split("@")[0] !== usn) {
    return "USN and email do not match";
  }

  const found = studentsDB.find((s) => s.usn === usn);

  if (!found) {
    return "Student not found";
  }

  return "success";
}