// Full-text search across all family fields
export function searchFamilies(families, query) {
  if (!query || query.trim() === "") return families;

  const q = query.toLowerCase().trim();

  return families.filter((family) => {
    const searchableText = [
      family.lastName,
      family.address.street,
      family.address.city,
      family.address.state,
      family.address.zip,
      family.staffTitle,
      ...family.adults.map((a) => `${a.firstName} ${family.lastName} ${a.email} ${a.phone}`),
      ...family.children.map((c) => c.firstName),
      ...family.groups.map((g) => g.name),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(q);
  });
}

// Get all unique groups from families
export function getAllGroups(families) {
  const groupSet = new Set();
  families.forEach((f) => f.groups.forEach((g) => groupSet.add(g.name)));
  return Array.from(groupSet).sort();
}

// Get upcoming birthdays (within next 30 days)
export function getUpcomingBirthdays(families, daysAhead = 30) {
  const today = new Date();
  const results = [];

  families.forEach((family) => {
    const allPeople = [...family.adults, ...family.children];
    allPeople.forEach((person) => {
      if (!person.birthday) return;

      const bday = new Date(person.birthday);
      const thisYear = new Date(today.getFullYear(), bday.getMonth(), bday.getDate());
      const nextYear = new Date(today.getFullYear() + 1, bday.getMonth(), bday.getDate());

      const upcoming = thisYear >= today ? thisYear : nextYear;
      const daysUntil = Math.ceil((upcoming - today) / (1000 * 60 * 60 * 24));

      if (daysUntil <= daysAhead) {
        results.push({
          familyId: family.id,
          lastName: family.lastName,
          firstName: person.firstName,
          birthday: person.birthday,
          daysUntil,
          date: upcoming,
        });
      }
    });
  });

  return results.sort((a, b) => a.daysUntil - b.daysUntil);
}

// Get recently added families (last N days)
export function getRecentFamilies(families, days = 90) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);

  return families
    .filter((f) => new Date(f.dateAdded) >= cutoff)
    .sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
}

// Format birthday for display
export function formatBirthday(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric" });
}

// Format date added for display
export function formatDateAdded(dateStr) {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T12:00:00");
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
}
