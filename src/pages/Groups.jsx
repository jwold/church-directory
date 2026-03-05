import { useState, useMemo } from "react";
import { useDirectory } from "../context/DirectoryContext";
import { getAllGroups } from "../utils/search";
import FamilyCard from "../components/FamilyCard";

export default function Groups() {
  const { families } = useDirectory();
  const [selectedGroup, setSelectedGroup] = useState(null);

  const allGroups = useMemo(() => getAllGroups(families), [families]);

  const familiesInGroup = useMemo(() => {
    if (!selectedGroup) return [];
    return families.filter((f) => f.groups.some((g) => g.name === selectedGroup));
  }, [families, selectedGroup]);

  return (
    <div className="page">
      {selectedGroup ? (
        <>
          <div className="page-header">
            <button className="back-btn" onClick={() => setSelectedGroup(null)}>
              &#8592; Groups
            </button>
            <h1 className="page-title">{selectedGroup}</h1>
          </div>
          <p className="group-count">{familiesInGroup.length} {familiesInGroup.length === 1 ? "family" : "families"}</p>
          <div className="family-list family-list--padded">
            {familiesInGroup.map((f) => <FamilyCard key={f.id} family={f} />)}
          </div>
        </>
      ) : (
        <>
          <h1 className="page-title page-title--padded">Groups</h1>
          <div className="group-list">
            {allGroups.map((group) => {
              const count = families.filter((f) => f.groups.some((g) => g.name === group)).length;
              return (
                <button
                  key={group}
                  className="group-row"
                  onClick={() => setSelectedGroup(group)}
                >
                  <span className="group-row-icon">&#9711;</span>
                  <span className="group-row-name">{group}</span>
                  <span className="group-row-count">{count}</span>
                  <span className="group-row-arrow">&#8250;</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
