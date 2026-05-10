import type {
  Note,
  NoteActionState,
  NoteFilters,
  NoteFormErrors,
  NoteFormValues
} from "@/lib/notes/types";

export const emptyNoteFormValues: NoteFormValues = {
  title: "",
  content: "",
  tags: "",
  courseId: ""
};

export const initialNoteActionState: NoteActionState = {
  status: "idle",
  values: emptyNoteFormValues
};

export type ValidatedNoteInput = {
  title: string;
  content: string;
  tags: string[];
  courseId: string | null;
};

export function getNoteFormValues(formData: FormData): NoteFormValues {
  return {
    title: getString(formData, "title"),
    content: getString(formData, "content"),
    tags: getString(formData, "tags"),
    courseId: getString(formData, "courseId")
  };
}

export function validateNoteForm(values: NoteFormValues) {
  const errors: NoteFormErrors = {};
  const tags = parseTags(values.tags);

  if (values.title.trim().length < 2) {
    errors.title = "Note title must be at least 2 characters.";
  }

  if (values.title.trim().length > 120) {
    errors.title = "Note title must be 120 characters or fewer.";
  }

  if (values.content.trim().length < 1) {
    errors.content = "Add some note content before saving.";
  }

  if (values.content.trim().length > 12000) {
    errors.content = "Note content must be 12,000 characters or fewer.";
  }

  if (tags.length > 8) {
    errors.tags = "Use 8 tags or fewer.";
  }

  if (tags.some((tag) => tag.length > 24)) {
    errors.tags = "Each tag must be 24 characters or fewer.";
  }

  if (tags.some((tag) => !/^[A-Za-z0-9][A-Za-z0-9 _-]*$/.test(tag))) {
    errors.tags = "Tags can use letters, numbers, spaces, dashes, and underscores.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      ok: false as const,
      errors
    };
  }

  return {
    ok: true as const,
    data: {
      title: values.title.trim(),
      content: values.content.trim(),
      tags,
      courseId: nullableString(values.courseId)
    } satisfies ValidatedNoteInput
  };
}

export function noteToFormValues(note: Note): NoteFormValues {
  return {
    title: note.title,
    content: note.content,
    tags: note.tags.join(", "),
    courseId: note.courseId ?? ""
  };
}

export function parseNoteFilters(searchParams: {
  q?: string | string[];
  courseId?: string | string[];
}): NoteFilters {
  const query = normalizeSearchQuery(getSearchParam(searchParams.q));
  const courseId = getSearchParam(searchParams.courseId)?.trim();

  return {
    ...(query ? { query } : {}),
    ...(courseId ? { courseId } : {})
  };
}

function parseTags(value: string) {
  const tags: string[] = [];
  const seenTags = new Set<string>();

  for (const rawTag of value.split(",")) {
    const tag = rawTag
      .trim()
      .replace(/^#+/, "")
      .replace(/\s+/g, " ");

    if (!tag) {
      continue;
    }

    const tagKey = tag.toLowerCase();

    if (!seenTags.has(tagKey)) {
      tags.push(tag);
      seenTags.add(tagKey);
    }
  }

  return tags;
}

function getSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function normalizeSearchQuery(value: string | undefined) {
  const query = value?.trim();

  if (!query) {
    return undefined;
  }

  return query.slice(0, 80);
}

function getString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value.trim() : "";
}

function nullableString(value: string) {
  const trimmed = value.trim();

  return trimmed.length > 0 ? trimmed : null;
}
