"use client";

import { ConfirmDialog } from "@/components/core/confirm-dialog";
import { Button } from "@/components/ui/button";
import { deleteNoteAction } from "@/lib/notes/actions";

type DeleteNoteButtonProps = {
  noteId: string;
  noteTitle: string;
};

export function DeleteNoteButton({ noteId, noteTitle }: DeleteNoteButtonProps) {
  return (
    <ConfirmDialog
      confirmLabel="Delete Note"
      description={`This will permanently delete ${noteTitle}. This action cannot be undone.`}
      onConfirm={() => deleteNoteAction(noteId)}
      title="Delete this note?"
      trigger={
        <Button size="sm" type="button" variant="destructive">
          Delete
        </Button>
      }
      variant="destructive"
    />
  );
}
