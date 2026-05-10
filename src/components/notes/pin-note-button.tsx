"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { toggleNotePinnedAction } from "@/lib/notes/actions";

type PinNoteButtonProps = {
  noteId: string;
  isPinned: boolean;
};

export function PinNoteButton({ noteId, isPinned }: PinNoteButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          await toggleNotePinnedAction(noteId);
          router.refresh();
        });
      }}
      size="sm"
      type="button"
      variant={isPinned ? "secondary" : "outline"}
    >
      {isPending ? "Saving..." : isPinned ? "Unpin" : "Pin"}
    </Button>
  );
}
