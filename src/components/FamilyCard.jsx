import { useNavigate } from "react-router-dom";

export default function FamilyCard({ family }) {
  const navigate = useNavigate();

  const adultNames = family.adults.map((a) => a.firstName).join(" & ");
  const childNames = family.children.map((c) => c.firstName).join(", ");
  const initials = family.adults
    .map((a) => a.firstName[0])
    .join("")
    .slice(0, 2);

  return (
    <button
      className="family-card"
      onClick={() => navigate(`/families/${family.id}`)}
    >
      <div className="family-card-photo">
        {family.photo ? (
          <img src={family.photo} alt={`${family.lastName} family`} loading="lazy" />
        ) : (
          <div className="family-card-initials">{initials}</div>
        )}
      </div>
      <div className="family-card-info">
        <p className="family-card-name">
          <strong>{family.lastName}</strong>
          {adultNames && <span className="family-card-adults"> &mdash; {adultNames}</span>}
        </p>
        {childNames && <p className="family-card-children">{childNames}</p>}
        {family.isStaff && family.staffTitle && (
          <span className="family-card-staff-badge">{family.staffTitle}</span>
        )}
      </div>
    </button>
  );
}
