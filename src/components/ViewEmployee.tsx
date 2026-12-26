import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

interface ViewEmployeeProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const ViewEmployee = ({
  isOpen,
  onClose,
  title,
  children,
}: ViewEmployeeProps) => {
  useEffect(() => {
    if (!isOpen) return;

    // 1. Prevent background scrolling while open
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // 2. Allow Escape key to close
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {title}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default ViewEmployee;
