import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDirectory } from "../context/DirectoryContext";
import { searchFamilies, getRecentFamilies, getUpcomingBirthdays, formatBirthday } from "../utils/search";
import FamilyCard from "../components/FamilyCard";

export default function Home() {
  const { families } = useDirectory();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const isSearching = query.trim().length > 0;
  const searchResults = isSearching ? searchFamilies(families, query) : [];
  const recentFamilies = getRecentFamilies(families, 90);
  const upcomingBirthdays = getUpcomingBirthdays(families, 14);

  return (
    <div className="page">
      {/* Search */}
      <div className="home-search-wrap">
        <div className="search-box">
          <span className="search-icon">&#128269;</span>
          <input
            type="search"
            placeholder="Search by name, address, group&hellip;"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery("")}>&#x2715;</button>
          )}
        </div>
      </div>

      {/* Search results */}
      {isSearching ? (
        <section className="page-section">
          <h2 className="section-title">
            {searchResults.length} result{searchResults.length !== 1 ? "s" : ""}
          </h2>
          {searchResults.length === 0 ? (
            <p className="empty-state">No families match &ldquo;{query}&rdquo;</p>
          ) : (
            <div className="family-list">
              {searchResults.map((f) => <FamilyCard key={f.id} family={f} />)}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Upcoming Birthdays */}
          {upcomingBirthdays.length > 0 && (
            <section className="page-section">
              <div className="section-header">
                <h2 className="section-title">Upcoming Birthdays</h2>
                <button className="section-link" onClick={() => navigate("/birthdays")}>See all</button>
              </div>
              <div className="birthday-chips">
                {upcomingBirthdays.slice(0, 5).map((b, i) => (
                  <button
                    key={i}
                    className="birthday-chip"
                    onClick={() => navigate(`/families/${b.familyId}`)}
                  >
                    <span className="birthday-chip-name">{b.firstName} {b.lastName}</span>
                    <span className="birthday-chip-date">
                      {b.daysUntil === 0 ? "Today!" : b.daysUntil === 1 ? "Tomorrow" : `in ${b.daysUntil} days`}
                      &nbsp;&middot;&nbsp;{formatBirthday(b.birthday)}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Recently Joined */}
          {recentFamilies.length > 0 && (
            <section className="page-section">
              <div className="section-header">
                <h2 className="section-title">Recently Joined</h2>
                <button className="section-link" onClick={() => navigate("/families")}>See all</button>
              </div>
              <div className="family-list">
                {recentFamilies.slice(0, 5).map((f) => <FamilyCard key={f.id} family={f} />)}
              </div>
            </section>
          )}

          {/* Directory count */}
          <section className="page-section">
            <button className="directory-cta" onClick={() => navigate("/families")}>
              <span className="directory-cta-count">{families.length}</span>
              <span className="directory-cta-label">families in the directory &rarr;</span>
            </button>
          </section>
        </>
      )}
    </div>
  );
}
