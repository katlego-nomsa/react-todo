import type { FormEvent } from "react";
import "./modal.css";

export type Note = {
  title: string;
  description: string;
  dueDate: string;
};

type ModalsProps = {
  initialNote?: Note;
  onCancel: () => void;
  onApply: (note: Note) => void;
};

function Modals({ initialNote, onCancel, onApply }: ModalsProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onApply({
      title: String(formData.get("title")).trim(),
      description: String(formData.get("description")).trim(),
      dueDate: String(formData.get("dueDate")),
    });
  }

  return (
    <div className="header">
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Close modal"
          onClick={onCancel}
        >
          &times;
        </button>
        <div className="model-content">
          <form onSubmit={handleSubmit}>
            <h1 className="h1" id="modal-title">
              {initialNote ? "Edit Note" : "New Note"}
            </h1>
            <label htmlFor="input-title">Title</label>
            <input
              id="input-title"
              name="title"
              type="text"
              defaultValue={initialNote?.title ?? ""}
              required
            />
            <label htmlFor="input-descr">Description</label>
            <input
              id="input-descr"
              name="description"
              type="text"
              defaultValue={initialNote?.description ?? ""}
            />
            <label htmlFor="input-date">Due date</label>
            <input
              id="input-date"
              name="dueDate"
              type="date"
              defaultValue={initialNote?.dueDate ?? ""}
            />
            <div className="btn">
              <button className="btn-cancel" type="button" onClick={onCancel}>
                Cancel
              </button>
              <button className="btn-apply" type="submit">
                {initialNote ? "Update" : "Apply"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Modals;
