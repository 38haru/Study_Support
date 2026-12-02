import { useEffect, useRef, useState } from "react";
import SimultaneousEquations from "./SimultaneousEquations";
import LessonPuzzle from "./LessonPuzzle";
import LessonViewer from "./LessonViewer";
import "./UnitFolders.css";

function UnitFolders({ subjectName, units }) {
  const [selectedUnitId, setSelectedUnitId] = useState(null);
  const [activeLesson, setActiveLesson] = useState(null);
  const selectedUnit = units.find((unit) => unit.id === selectedUnitId);
  const backButtonRef = useRef(null);
  const headingRef = useRef(null);
  const hasOpenedUnit = useRef(false);

  useEffect(() => {
    if (selectedUnitId !== null) {
      hasOpenedUnit.current = true;
      backButtonRef.current?.focus();
    } else if (hasOpenedUnit.current) {
      headingRef.current?.focus();
    }
  }, [selectedUnitId]);

  return (
    <div className="unit-folders">
      <div className="unit-folders-heading">
        {selectedUnit && (
          <button
            type="button"
            className="unit-folders-back"
            ref={backButtonRef}
            onClick={() => setSelectedUnitId(null)}
          >
            <span aria-hidden="true">←</span> 単元一覧に戻る
          </button>
        )}
        <h2 ref={headingRef} tabIndex={-1}>
          {selectedUnit ? selectedUnit.name : `${subjectName}の単元`}
        </h2>
      </div>

      {selectedUnit ? (
        selectedUnit.id === "math-simultaneous-equations" ? (
          <LessonPuzzle onOpen={setActiveLesson} />
        ) : selectedUnit.chapters.length > 0 ? (
          <ul className="unit-chapters" aria-label={`${selectedUnit.name}の章`}>
            {selectedUnit.chapters.map((chapter) => (
              <li className="unit-chapter" key={chapter.id}>
                <span className="unit-chapter-icon" aria-hidden="true" />
                <span>{chapter.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="unit-folders-empty">章はまだ登録されていません</p>
        )
      ) : units.length > 0 ? (
        <ul className="unit-folders-grid" aria-label={`${subjectName}の単元一覧`}>
          {units.map((unit) => (
            <li key={unit.id}>
              <button
                type="button"
                className="unit-folder-button"
                onClick={() => setSelectedUnitId(unit.id)}
              >
                <span className="unit-folder-icon" aria-hidden="true" />
                <span className="unit-folder-name">{unit.name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="unit-folders-empty">単元はまだ登録されていません</p>
      )}
      {activeLesson === "introduction" && (
        <LessonViewer title="連立方程式①" onClose={() => setActiveLesson(null)}>
          <SimultaneousEquations />
        </LessonViewer>
      )}
    </div>
  );
}

export default UnitFolders;


