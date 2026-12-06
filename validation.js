
const allowedStatuses = [
  "Applied",
  "Interview",
  "Accepted",
  "Rejected"
];

function validateInternship(data) {
  const { name, company, role, status } = data;

  if (!name || !company || !role) {
    return "Name, company and role are required";
  }

  if (
    typeof name !== "string" ||
    typeof company !== "string" ||
    typeof role !== "string"
  ) {
    return "Name, company and role must be strings";
  }

  if (
    status !== undefined &&
    !allowedStatuses.includes(status)
  ) {
    return "Invalid status";
  }

  if (
    !name.trim() ||
    !company.trim() ||
    !role.trim()
  ) {
    return "Fields cannot be empty";
  }

  return null;
}

module.exports = { validateInternship };
