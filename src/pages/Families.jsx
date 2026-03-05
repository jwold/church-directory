import { useState, useMemo } from "react";
import { useDirectory } from "../context/DirectoryContext";
import { searchFamilies } from "../utils/search";
import FamilyCard from "../components/FamilyCard";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function Families() {
  const { families } = useDirectory();
  const [query, setQuery] = useState("");

  const sorted = useMemo(
    () => [...families].sort((a, b) => a.lastName.localeCompare(b.lastName)),
    [families]
  );

  const isSearching = query.trim().length > 0;
  const displayed = isSearching ? searchFamilies(sorted, query) : sorted;

  // Group by first letter when not searching
  const grouped = useMemo(() => {
    if (isSearching) return null;
    return displayed.reduce((acc, f) => {
      const letter = f.lastName[0].toUpperCase();
      if (!acc[letter]) acc[letter] = [];
      acc[letter].push(f);
      return acc;
    }, {});
  }, [displayed, isSearching]);

  const presentLetters = grouped ? Object.keys(grouped).sort() : [];

  function scrollToLetter(letter) {
    const el = document.getElementById(`letter-${letter}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="page families-page">
      {/* Search */}
      <div className="families-search-wrap">
        <div className="search-box">
          <span className="search-icon">&#128269;</span>
          <input
            type="search"
            placeholder="Search families&hellip;"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery("")}>&#x2715;</button>
          )}
        </div>
      </div>

      <div className="families-body">
        <div className="families-list-wrap">
          {isSearching ? (
            <section className="page-section">
              <h2 className="section-title">
                {displayed.length} result{displayed.length !== 1 ? "s" : ""}
              </h2>
              {displayed.length === 0 ? (
                <p className="empty-state">No families match &ldquo;{query}&rdquo;</p>
              ) : (
                <div className="family-list">
                  {displayed.map((f) => <FamilyCard key={f.id} family={f} />)}
                </div>
              )}
            </section>
          ) : (
            presentLetters.map((letter) => (
              <section key={letter} id={`letter-${letter}`} className="letter-section">
                <h2 className="letter-heading">{letter}</h2>
                <div className="family-list">
                  {grouped[letter].map((f) => <FamilyCard key={f.id} family={f} />)}
                </div>
              </section>
            ))
          )}
        </div>

        {/* A-Z Index */}
        {!isSearching && (
          <div className="az-index">
            {LETTERS.map((letter) => (
              <button
                key={letter}
                className={`az-letter${presentLetters.includes(letter) ? " az-letter--active" : ""}`}
                onClick={() => scrollToLetter(letter)}
                disabled={!presentLetters.includes(letter)}
              >
                {letter}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
