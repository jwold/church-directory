import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDirectory } from "../context/DirectoryContext";
import { formatBirthday } from "../utils/search";

export default function Birthdays() {
  const { families } = useDirectory();
  const navigate = useNavigate();

  // Build full birthday list sorted by day of year (upcoming first)
  const allBirthdays = useMemo(() => {
    const today = new Date();
    const todayDoy = dayOfYear(today);
    const results = [];

    families.forEach((family) => {
      const allPeople = [...family.adults, ...family.children];
      allPeople.forEach((person) => {
        if (!person.birthday) return;
        const bday = new Date(person.birthday + "T12:00:00");
        const bdayDoy = dayOfYear(bday);
        const daysUntil = bdayDoy >= todayDoy
          ? bdayDoy - todayDoy
          : 366 - todayDoy + bdayDoy;

        results.push({
          familyId: family.id,
          lastName: family.lastName,
          firstName: person.firstName,
          birthday: person.birthday,
          daysUntil,
        });
      });
    });

    return results.sort((a, b) => a.daysUntil - b.daysUntil);
  }, [families]);

  // Group by month
  const grouped = useMemo(() => {
    return allBirthdays.reduce((acc, b) => {
      const month = new Date(b.birthday + "T12:00:00").toLocaleString("en-US", { month: "long" });
      if (!acc[month]) acc[month] = [];
      acc[month].push(b);
      return acc;
    }, {});
  }, [allBirthdays]);

  // Re-order months starting from current month
  const today = new Date();
  const monthsOrdered = Array.from({ length: 12 }, (_, i) => {
    const d = new Date(today.getFullYear(), today.getMonth() + i, 1);
    return d.toLocaleString("en-US", { month: "long" });
  }).filter((m) => grouped[m]);

  return (
    <div className="page">
      <h1 className="page-title page-title--padded">Birthdays</h1>

      {monthsOrdered.map((month) => (
        <section key={month} className="birthday-month-section">
          <h2 className="birthday-month-heading">{month}</h2>
          <div className="birthday-list">
            {grouped[month].map((b, i) => (
              <button
                key={i}
                className="birthday-row"
                onClick={() => navigate(`/families/${b.familyId}`)}
              >
                <div className="birthday-row-date">
                  <span>{new Date(b.birthday + "T12:00:00").getDate()}</span>
                </div>
                <div className="birthday-row-info">
                  <span className="birthday-row-name">{b.firstName} {b.lastName}</span>
                  {b.daysUntil === 0 && <span className="birthday-badge">Today!</span>}
                  {b.daysUntil === 1 && <span className="birthday-badge birthday-badge--soon">Tomorrow</span>}
                  {b.daysUntil > 1 && b.daysUntil <= 7 && (
                    <span className="birthday-badge birthday-badge--soon">This week</span>
                  )}
                </div>
                <span className="birthday-row-arrow">&#8250;</span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function dayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}
