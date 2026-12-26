# Browser Notes: Project Document

Fhraj · 23 December 2026

## Purpose

**Problem:** When I watch a YouTube video or read an article, I have to open Obsidian separately to make notes.

**Solution:** A very light web app that fits in a narrow panel beside a video or article, and also works in a full tab. Notes connect to each other through wiki links.

**Light means:**

- Memory use as low and speed as high as I can make them.
- The app’s own code stays under 200 KB.
- Stretch target: it opens in under 1 second.
- I will measure memory and load time in Chrome after version 1, then improve on those readings.

**Why I am building it:** To learn frontend development through a project that I will use myself.

**Platform:** A normal web app with no extension to install. On a laptop, I use it in Chrome’s Split View beside the page, or in its own full tab.

## Features

**Main feature: full Markdown.** In version 1, “full” means:

- Basic Markdown: headings, bold, italic, lists, links, quotes and code blocks.
- GitHub additions: tables, task lists and strikethrough.
- Writing in Edit view and reading in Preview.

**Other version 1 features:**

- Click a wiki link to open that note, or create it if it does not exist.
- Create, edit and delete notes.
- Export and import notes as a JSON file.

**Later:** backlinks, search, a list of unwritten topics, maths, diagrams, callouts and images.

## Data

Each note has four properties. More can be added later.

- `id`: made with `crypto.randomUUID()`. It never changes.
- `title`: used by wiki links. No two notes can share a title, even with different capital letters. A title cannot be empty or contain `[`, `]` or `|`.
- `content`: the full Markdown text.
- `updatedAt`: ISO date and time of the last save.

All notes are kept in one array in `localStorage`.

**Rename:** update the matching wiki links in all notes.

**Export:** download a JSON file in the form `{ "version": 1, "notes": [] }`.

**Import:**

1. Check all four properties of every note before saving anything.
2. If the file is wrong, change nothing.
3. If a note has the same `id` or title as an existing note but is different, ask which one to keep.

## Screen

**Full tab:** note list on the left, editor or preview in the centre. The top bar has the note title, Edit / Preview, save status and a menu with Delete. Settings at the bottom left opens Export and Import.

**Narrow panel:** the list is hidden. The top bar has a List button and a + button. List opens the notes over the editor. The Settings icon stays at the bottom.

**Messages:**

- No notes: “No notes yet. Click + to create one, or open Settings to import a backup.”
- Saving: “Saving...”, then “Saved” only after the save works.
- Delete: “Delete ‘\[Note Title\]’? This cannot be undone.” (Cancel / Delete)
- Duplicate title: “A note with this title already exists.”
- Wrong file: “Invalid backup file. Your existing notes were not changed.”
- Storage full: “Storage is full. Please export a JSON backup from Settings.”
- Import done: “Imported X notes successfully.”

**Later:** table of contents on the right, search and folders.

## Components

- App
  - NoteList: NewNoteButton, NoteItem
  - TopBar: ListButton, NewNoteButton, NoteTitle, ModeToggle, SaveStatus, NoteMenu
  - Editor
  - Preview
  - SettingsMenu: ExportButton, ImportButton
  - ConfirmDialog
  - Message

**Code that is not on screen:**

- `noteStore`: load, save, create, update, rename, delete.
- `markdown`: `marked`, the wiki link rule and DOMPurify.
- `backup`: export, check and import.
