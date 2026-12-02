import "./LessonPuzzle.css";

// 教材が増えたら、この一覧に項目を追加する。
const lessons = [
  { id: "introduction", title: "連立方程式①", detail: "連立方程式の基本", available: true },
  { id: "second", title: "連立方程式②", detail: "準備中", available: false },
  { id: "addition", title: "加減法", detail: "準備中", available: false },
];

function LessonPuzzle({ onOpen }) {
  return (
    <section className="lesson-puzzle" aria-label="連立方程式の教材一覧">
      <p className="lesson-puzzle-intro">学びたい教材を選ぼう</p>
      <ol className="lesson-puzzle-list">
        {lessons.map((lesson, index) => (
          <li className="lesson-puzzle-piece" key={lesson.id}>
            <button
              className="lesson-puzzle-block"
              type="button"
              disabled={!lesson.available}
              onClick={() => onOpen?.(lesson.id)}
            >
              <span className="lesson-puzzle-face">
                <span className="lesson-puzzle-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className="lesson-puzzle-labels">
                  <span className="lesson-puzzle-title">{lesson.title}</span>
                  <span className="lesson-puzzle-detail">{lesson.detail}</span>
                </span>
                <span className="lesson-puzzle-action" aria-hidden="true">{lesson.available ? "→" : "・"}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default LessonPuzzle;
