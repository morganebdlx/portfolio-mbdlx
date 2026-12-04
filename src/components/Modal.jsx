import { useId } from "react";
import { X } from "lucide-react";
import useDialog from "../hooks/useDialog";
import "./Modal.css";

function Modal({ title, className, onClose, children }) {
  const dialogRef = useDialog(onClose);
  const titleId = useId();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        ref={dialogRef}
        className={"modal-content " + (className || "")}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="close-btn" aria-label="Fermer" onClick={onClose}>
          <X size={28} strokeWidth={1.5} />
        </button>
        <h3 id={titleId}>{title}</h3>
        {children}
      </div>
    </div>
  );
}

export default Modal;
