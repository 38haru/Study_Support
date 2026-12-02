import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import "./LessonViewer.css";

// 教科フォルダーのクリッピングを避けて画面全体に表示する。
function LessonViewer({ title, onClose, children }) {
  const titleId = useId();
  const viewerRef = useRef(null);
  const backRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    backRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = [...viewerRef.current.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )].filter((element) => element.getClientRects().length > 0);
    if (focusable.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return createPortal(
    <section
      className="lesson-viewer"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      ref={viewerRef}
      onKeyDown={handleKeyDown}
    >
      <header className="lesson-viewer-header">
        <button type="button" className="lesson-viewer-back" ref={backRef} onClick={onClose}>
          <span aria-hidden="true">←</span> 教材一覧に戻る
        </button>
        <h2 id={titleId}>{title}</h2>
      </header>
      <div className="lesson-viewer-content" tabIndex={0} aria-label="教材本文">
        <div className="lesson-viewer-pages">{children}</div>
      </div>
    </section>,
    document.body,
  );
}

export default LessonViewer;
