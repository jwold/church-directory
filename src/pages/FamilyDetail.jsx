import { useParams, useNavigate } from "react-router-dom";
import { useDirectory } from "../context/DirectoryContext";
import { formatBirthday, formatDateAdded } from "../utils/search";

export default function FamilyDetail() {
  const { id } = useParams();
  const { families } = useDirectory();
  const navigate = useNavigate();

  const family = families.find((f) => f.id === id);
  if (!family) return <div className="page"><p className="empty-state">Family not found.</p></div>;

  const { lastName, photo, address, adults, children, groups, isStaff, staffTitle, dateAdded } = family;
  const adultNames = adults.map((a) => a.firstName).join(" & ");
  const initials = adults.map((a) => a.firstName[0]).join("").slice(0, 2);

  const mapsUrl = `https://maps.apple.com/?q=${encodeURIComponent(
    `${address.street}, ${address.city}, ${address.state} ${address.zip}`
  )}`;

  const uniqueGroups = Array.from(new Map(groups.map((g) => [g.name, g])).values());

  return (
    <div className="detail-page">
      {/* Back button */}
      <button className="detail-back" onClick={() => navigate(-1)}>
        &#8592; Back
      </button>

      {/* Hero photo */}
      <div className="detail-photo-wrap">
        {photo ? (
          <img src={photo} alt={`${lastName} family`} className="detail-photo" />
        ) : (
          <div className="detail-photo-placeholder">
            <span className="detail-initials">{initials}</span>
          </div>
        )}
      </div>

      {/* Names */}
      <div className="detail-names">
        <h1 className="detail-family-name">{lastName}</h1>
        <p className="detail-adults">{adultNames}</p>
        {children.length > 0 && (
          <p className="detail-children">{children.map((c) => c.firstName).join(", ")}</p>
        )}
        {isStaff && staffTitle && (
          <span className="detail-staff-badge">{staffTitle}</span>
        )}
      </div>

      {/* Contact info */}
      <div className="detail-section">
        {/* Address */}
        {address.street && (
          <a href={mapsUrl} className="detail-row detail-row--link" target="_blank" rel="noopener noreferrer">
            <span className="detail-row-icon">&#128205;</span>
            <div className="detail-row-content">
              <span>{address.street}</span>
              <span>{address.city}, {address.state} {address.zip}</span>
            </div>
            <span className="detail-row-arrow">&#8599;</span>
          </a>
        )}

        {/* Adult phones + emails */}
        {adults.map((adult, i) => (
          <div key={i} className="detail-person-block">
            {adults.length > 1 && <p className="detail-person-name">{adult.firstName}</p>}
            {adult.phone && (
              <a href={`tel:${adult.phone.replace(/\D/g, "")}`} className="detail-row detail-row--link">
                <span className="detail-row-icon">&#128222;</span>
                <span className="detail-row-content">{adult.phone}</span>
              </a>
            )}
            {adult.email && (
              <a href={`mailto:${adult.email}`} className="detail-row detail-row--link">
                <span className="detail-row-icon">&#9993;</span>
                <span className="detail-row-content">{adult.email}</span>
              </a>
            )}
            {adult.birthday && (
              <div className="detail-row">
                <span className="detail-row-icon">&#127874;</span>
                <span className="detail-row-content">{formatBirthday(adult.birthday)}</span>
              </div>
            )}
          </div>
        ))}

        {/* Children birthdays */}
        {children.some((c) => c.birthday) && (
          <div className="detail-person-block">
            <p className="detail-person-name">Children</p>
            {children.map((child, i) => (
              <div key={i} className="detail-row">
                <span className="detail-row-icon">&#127874;</span>
                <span className="detail-row-content">
                  {child.firstName}{child.birthday ? ` &mdash; ${formatBirthday(child.birthday)}` : ""}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Groups */}
      {uniqueGroups.length > 0 && (
        <div className="detail-section">
          <h2 className="detail-section-title">Groups</h2>
          {uniqueGroups.map((g, i) => (
            <div key={i} className="detail-row">
              <span className="detail-row-icon">&#9711;</span>
              <span className="detail-row-content">{g.name}</span>
              {g.member && <span className="detail-row-sub">{g.member}</span>}
            </div>
          ))}
        </div>
      )}

      {/* Joined */}
      {dateAdded && (
        <p className="detail-joined">Member since {formatDateAdded(dateAdded)}</p>
      )}
    </div>
  );
}
