import { useRef, useState } from "react";
import Modals from "./modal";
import type { Note } from "./modal";
import "./hero.css";
import { Trash, Pen } from "reicon-react";

type HeroProps = {
  searchTerm: string;
};

type Task = Note & {
  id: number;
  completed: boolean;
};

function Hero({ searchTerm }: HeroProps) {
  const [showModal, setShowModal] = useState(false);
  const [notes, setNotes] = useState<Task[]>([]);
  const [isSelectMode, setIsSelectMode] = useState(false);
  const [selectedTaskIds, setSelectedTaskIds] = useState<Set<number>>(
    new Set(),
  );
  const [editingId, setEditingId] = useState<number | null>(null);
  const nextTaskId = useRef(0);
  const normalizedSearchTerm = searchTerm.trim().toLocaleLowerCase();
  const filteredNotes = notes
    .filter((note) =>
      `${note.title} ${note.description} ${note.dueDate}`
        .toLocaleLowerCase()
        .includes(normalizedSearchTerm),
    );
  const allVisibleSelected =
    filteredNotes.length > 0 &&
    filteredNotes.every((note) => selectedTaskIds.has(note.id));

  function applyNote(note: Note) {
    setNotes((currentNotes) =>
      editingId === null
        ? [
            ...currentNotes,
            { ...note, id: ++nextTaskId.current, completed: false },
          ]
        : currentNotes.map((currentNote) =>
            currentNote.id === editingId
              ? { ...currentNote, ...note }
              : currentNote,
          ),
    );
    setEditingId(null);
    setShowModal(false);
  }

  function closeModal() {
    setEditingId(null);
    setShowModal(false);
  }

  function toggleSelectMode() {
    if (isSelectMode) {
      setSelectedTaskIds(new Set());
    }
    setIsSelectMode(!isSelectMode);
  }

  function toggleAllVisible() {
    setSelectedTaskIds((currentIds) => {
      const nextIds = new Set(currentIds);
      filteredNotes.forEach(({ id }) => {
        if (allVisibleSelected) {
          nextIds.delete(id);
        } else {
          nextIds.add(id);
        }
      });
      return nextIds;
    });
  }

  function deleteSelected() {
    setNotes((currentNotes) =>
      currentNotes.filter((note) => !selectedTaskIds.has(note.id)),
    );
    setSelectedTaskIds(new Set());
    setIsSelectMode(false);
  }

  return (
    <main className="hero-container">
      {showModal && (
        <Modals
          initialNote={
            editingId === null
              ? undefined
              : notes.find((note) => note.id === editingId)
          }
          onCancel={closeModal}
          onApply={applyNote}
        />
      )}
      {notes.length > 0 && (
        <>
          <div className="bulk-actions" role="group" aria-label="Bulk task actions">
            {isSelectMode && filteredNotes.length > 0 && (
              <button
                className="bulk-action"
                type="button"
                onClick={toggleAllVisible}
              >
                {allVisibleSelected ? "Deselect visible" : "Select all visible"}
              </button>
            )}
            {isSelectMode ? (
              <>
                <button
                  className="bulk-action bulk-delete"
                  type="button"
                  disabled={selectedTaskIds.size === 0}
                  onClick={deleteSelected}
                >
                  Delete selected ({selectedTaskIds.size})
                </button>
                <button
                  className="bulk-action"
                  type="button"
                  onClick={toggleSelectMode}
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                className="bulk-action"
                type="button"
                onClick={toggleSelectMode}
              >
                Select tasks to delete
              </button>
            )}
          </div>
          <section className="notes-list" aria-label="Saved notes">
            {filteredNotes.map((note) => (
              <div className="note-card" key={note.id}>
                <div className="note-check">
                  <input
                    className="check"
                    type="checkbox"
                    checked={
                      isSelectMode
                        ? selectedTaskIds.has(note.id)
                        : note.completed
                    }
                    aria-label={
                      isSelectMode
                        ? `Select ${note.title} for deletion`
                        : `Mark ${note.title} as complete`
                    }
                    onChange={() => {
                      if (isSelectMode) {
                        setSelectedTaskIds((currentIds) => {
                          const nextIds = new Set(currentIds);
                          if (nextIds.has(note.id)) {
                            nextIds.delete(note.id);
                          } else {
                            nextIds.add(note.id);
                          }
                          return nextIds;
                        });
                      } else {
                        setNotes((currentNotes) =>
                          currentNotes.map((item) =>
                            item.id === note.id
                              ? { ...item, completed: !item.completed }
                              : item,
                          ),
                        );
                      }
                    }}
                  />
                </div>

                <div className="note-content">
                  <h2 className={note.completed ? "completed" : undefined}>
                    {note.title}
                  </h2>
                  {note.description && <p>Description: {note.description}</p>}
                </div>
                <div className="note-due-date">
                  {note.dueDate && <p>Due: {note.dueDate}</p>}
                </div>
                <div className="note-actions">
                  <button
                    className="note-action"
                    type="button"
                    aria-label={`Edit ${note.title}`}
                    onClick={() => {
                      setEditingId(note.id);
                      setShowModal(true);
                    }}
                  >
                    <Pen aria-hidden="true" />
                  </button>
                  <Trash
                    className="note-action delete"
                    type="button"
                    aria-label={`Delete ${note.title}`}
                    onClick={() => {
                      setNotes((currentNotes) =>
                        currentNotes.filter((item) => item.id !== note.id),
                      );
                      setSelectedTaskIds((currentIds) => {
                        const nextIds = new Set(currentIds);
                        nextIds.delete(note.id);
                        return nextIds;
                      });
                    }}
                  />
                </div>
              </div>
            ))}
          </section>
        </>
      )}
      {notes.length > 0 && filteredNotes.length === 0 && (
        <p className="no-results" role="status">
          No notes match “{searchTerm}”.
        </p>
      )}

      <button className="btn-add" onClick={() => setShowModal(true)}>
        +
      </button>
    </main>
  );
}
export default Hero;
