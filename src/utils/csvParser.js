import Papa from "papaparse";

// Parses Instant Church Directory CSV export into our family data model
// Expected columns (adjust if export format differs):
// Family Name, Husband First, Wife First, Child 1, Child 2, Child 3,
// Address, City, State, Zip, Husband Phone, Wife Phone,
// Husband Email, Wife Email, Photo URL, Husband Birthday, Wife Birthday,
// Child 1 Birthday, Child 2 Birthday, Child 3 Birthday,
// Anniversary, Groups, Staff, Staff Title, Date Added

export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const families = results.data.map((row, i) => parseFamilyRow(row, i));
          resolve(families.filter(Boolean));
        } catch (err) {
          reject(err);
        }
      },
      error: reject,
    });
  });
}

function parseFamilyRow(row, index) {
  const get = (key) => (row[key] || "").trim();

  const adults = [];
  if (get("Husband First") || get("Adult 1 First")) {
    adults.push({
      firstName: get("Husband First") || get("Adult 1 First"),
      phone: get("Husband Phone") || get("Adult 1 Phone"),
      email: get("Husband Email") || get("Adult 1 Email"),
      birthday: get("Husband Birthday") || get("Adult 1 Birthday"),
    });
  }
  if (get("Wife First") || get("Adult 2 First")) {
    adults.push({
      firstName: get("Wife First") || get("Adult 2 First"),
      phone: get("Wife Phone") || get("Adult 2 Phone"),
      email: get("Wife Email") || get("Adult 2 Email"),
      birthday: get("Wife Birthday") || get("Adult 2 Birthday"),
    });
  }

  const children = [];
  for (let i = 1; i <= 6; i++) {
    const name = get(`Child ${i}`) || get(`Child${i}`);
    if (name) {
      children.push({
        firstName: name,
        birthday: get(`Child ${i} Birthday`) || get(`Child${i}Birthday`),
      });
    }
  }

  const groupsRaw = get("Groups");
  const groups = groupsRaw
    ? groupsRaw.split(";").map((g) => ({ name: g.trim(), member: adults[0]?.firstName || "" }))
    : [];

  return {
    id: String(index + 1),
    lastName: get("Family Name") || get("Last Name"),
    photo: get("Photo URL") || null,
    address: {
      street: get("Address"),
      city: get("City"),
      state: get("State"),
      zip: get("Zip"),
    },
    adults,
    children,
    groups,
    isStaff: get("Staff").toLowerCase() === "yes" || get("Staff").toLowerCase() === "true",
    staffTitle: get("Staff Title"),
    dateAdded: get("Date Added") || new Date().toISOString().split("T")[0],
  };
}
