"use client";

import { createContext, useContext, useState, useTransition, type ReactNode } from "react";
import { Archive, Loader2, RotateCcw, Trash2, X } from "lucide-react";
import { removeRecordsAction, restoreRecordsAction, purgeRecordsAction, type TrashActionResult } from "@/lib/actions/trash.actions";
import { useIsAdmin } from "@/components/dashboard/RoleContext";
import { showConfirmModal, showToast } from "@/lib/sweetalert";
import { countLabel, isArchiveKind, type TrashKind } from "@/lib/utils/trash-kinds";

interface Selection {
  ids: string[];
  selected: string[];
  setSelected: (ids: string[]) => void;
}

const SelectionContext = createContext<Selection>({ ids: [], selected: [], setSelected: () => {} });

type BulkSelectProps = {
  ids: string[];
  /** Shows "Select all" above a list of cards. Tables use SelectAll in their header instead. */
  cards?: boolean;
  children: ReactNode;
} & (
  | { kind: TrashKind; trash?: undefined }
  | { trash: "TRASH" | "ARCHIVE"; kind?: undefined }
);

/** Adds "select several, then delete or archive" to a list, for Admins. Put SelectAll and SelectRow inside its table. */
export function BulkSelect({ ids, cards, children, kind, trash }: BulkSelectProps) {
  const isAdmin = useIsAdmin();
  const [picked, setSelected] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();
  // Rows that a filter or a delete took off the page no longer count.
  const selected = picked.filter((id) => ids.includes(id));

  function run(action: () => Promise<TrashActionResult>) {
    startTransition(async () => {
      try {
        const res = await action();
        if (res.success) {
          setSelected([]);
          showToast.success("Done", res.message);
        } else {
          showToast.error("Not done", res.message);
        }
      } catch {
        showToast.error("Not done", "Please check your connection and try again.");
      }
    });
  }

  async function remove() {
    if (!kind) return;
    const what = countLabel(kind, selected.length);
    const archive = isArchiveKind(kind);
    const ok = await showConfirmModal({
      title: archive ? `Archive ${what}?` : `Delete ${what}?`,
      text: archive
        ? "Archived records leave this list but are never deleted. You can bring them back from Trash."
        : kind === "lead"
          ? "They move to Trash and stay there until you delete them."
          : "They move to Trash. You can restore them for 30 days.",
      confirmButtonText: archive ? "Archive" : "Move to Trash",
      isDangerous: !archive,
    });
    if (ok) run(() => removeRecordsAction(kind, selected));
  }

  async function purge() {
    const ok = await showConfirmModal({
      title: `Delete ${selected.length} forever?`,
      text: "This cannot be undone.",
      confirmButtonText: "Delete forever",
      isDangerous: true,
    });
    if (ok) run(() => purgeRecordsAction(selected));
  }

  const danger = "bg-rose-600 hover:bg-rose-700 text-white";
  const primary = "bg-[#087fc3] hover:bg-[#0a6ba3] text-white";
  const button = "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors disabled:opacity-50";

  return (
    <SelectionContext.Provider value={{ ids, selected, setSelected }}>
      {cards && isAdmin && ids.length > 0 && (
        <label className="flex items-center gap-2 w-fit px-1 py-2 text-xs font-semibold text-[#071a28] cursor-pointer">
          <SelectAllBox />
          Select all
        </label>
      )}
      {children}
      {selected.length > 0 && (
        <div className="fixed bottom-4 inset-x-4 lg:left-[17rem] z-40 flex justify-center pointer-events-none">
          <div
            role="region"
            aria-label="Selected records"
            className="pointer-events-auto flex flex-wrap items-center gap-2 p-2.5 pl-4 rounded-2xl bg-white border border-[rgba(7,26,40,0.14)] shadow-lg"
          >
            <span className="text-xs font-semibold text-[#071a28] mr-2" aria-live="polite">
              {selected.length} selected
            </span>
            {kind && (
              <button type="button" disabled={isPending} onClick={remove} className={`${button} ${isArchiveKind(kind) ? primary : danger}`}>
                {isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : isArchiveKind(kind) ? <Archive className="w-3.5 h-3.5" /> : <Trash2 className="w-3.5 h-3.5" />}
                {isArchiveKind(kind) ? "Archive" : "Delete"}
              </button>
            )}
            {trash && (
              <button type="button" disabled={isPending} onClick={() => run(() => restoreRecordsAction(selected))} className={`${button} ${primary}`}>
                {isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
                Restore
              </button>
            )}
            {trash === "TRASH" && (
              <button type="button" disabled={isPending} onClick={purge} className={`${button} ${danger}`}>
                <Trash2 className="w-3.5 h-3.5" />
                Delete forever
              </button>
            )}
            <button
              type="button"
              onClick={() => setSelected([])}
              className={`${button} text-[#647581] hover:bg-slate-100 hover:text-[#071a28]`}
            >
              <X className="w-3.5 h-3.5" />
              Clear
            </button>
          </div>
        </div>
      )}
    </SelectionContext.Provider>
  );
}

const BOX = "w-4 h-4 accent-[#087fc3] cursor-pointer align-middle";

function SelectAllBox() {
  const { ids, selected, setSelected } = useContext(SelectionContext);
  const all = selected.length === ids.length;
  return (
    <input
      type="checkbox"
      className={BOX}
      checked={all}
      ref={(el) => {
        if (el) el.indeterminate = selected.length > 0 && !all;
      }}
      onChange={() => setSelected(all ? [] : ids)}
      aria-label="Select all on this page"
    />
  );
}

/** Header cell with the "select all on this page" checkbox. Renders nothing for an empty list. */
export function SelectAll() {
  const isAdmin = useIsAdmin();
  const { ids } = useContext(SelectionContext);
  if (!isAdmin || ids.length === 0) return null;
  return (
    <th scope="col" className="w-12 px-4 py-3 text-center">
      <SelectAllBox />
    </th>
  );
}

/** One record's checkbox, for cards. */
export function SelectBox({ id, label }: { id: string; label: string }) {
  const isAdmin = useIsAdmin();
  const { selected, setSelected } = useContext(SelectionContext);
  if (!isAdmin) return null;
  const on = selected.includes(id);
  return (
    <input
      type="checkbox"
      className={BOX}
      checked={on}
      onChange={() => setSelected(on ? selected.filter((s) => s !== id) : [...selected, id])}
      aria-label={`Select ${label}`}
    />
  );
}

/** One record's checkbox as a table cell. */
export function SelectRow(props: { id: string; label: string }) {
  const isAdmin = useIsAdmin();
  if (!isAdmin) return null;
  return (
    <td className="w-12 px-4 py-3 text-center">
      <SelectBox {...props} />
    </td>
  );
}
