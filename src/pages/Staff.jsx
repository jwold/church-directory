import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDirectory } from "../context/DirectoryContext";

export default function Staff() {
  const { families } = useDirectory();
  const navigate = useNavigate();

  const staffFamilies = useMemo(
    () => families.filter((f) => f.isStaff).sort((a, b) => a.lastName.localeCompare(b.lastName)),
    [families]
  );

  if (staffFamilies.length === 0) {
    return (
      <div className="page">
        <h1 className="page-title page-title--padded">Staff</h1>
        <p className="empty-state">No staff members found.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1 className="page-title page-title--padded">Staff</h1>
      <div className="staff-grid">
        {staffFamilies.map((family) => {
          const initials = family.adults.map((a) => a.firstName[0]).join("").slice(0, 2);
          const adultNames = family.adults.map((a) => a.firstName).join(" & ");

          return (
            <button
              key={family.id}
              className="staff-card"
              onClick={() => navigate(`/families/${family.id}`)}
            >
              <div className="staff-card-photo">
                {family.photo ? (
                  <img src={family.photo} alt={`${family.lastName} family`} />
                ) : (
                  <div className="staff-card-initials">{initials}</div>
                )}
              </div>
              <div className="staff-card-info">
                <p className="staff-card-title">{family.staffTitle}</p>
                <p className="staff-card-name">{adultNames} {family.lastName}</p>
                {family.adults[0]?.email && (
                  <a
                    href={`mailto:${family.adults[0].email}`}
                    className="staff-card-email"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {family.adults[0].email}
                  </a>
                )}
                {family.adults[0]?.phone && (
                  <a
                    href={`tel:${family.adults[0].phone.replace(/\D/g, "")}`}
                    className="staff-card-phone"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {family.adults[0].phone}
                  </a>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
