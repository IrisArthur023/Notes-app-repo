(() => {
  const NOTES_KEY = 'quiet-notes.items.v1';
  const SETTINGS_KEY = 'quiet-notes.settings.v1';
  const defaults = { font: 'serif', size: 18, bold: false, italic: false, underline: false };
  const $ = (id) => document.getElementById(id);
  const ui = {
    search: $('search-notes'), clearSearch: $('clear-search'), font: $('font-family'), size: $('size-value'),
    sizeDown: $('size-down'), sizeUp: $('size-up'), bold: $('bold-button'), italic: $('italic-button'), underline: $('underline-button'),
    delete: $('delete-note'), sidebar: $('sidebar'), hideSidebar: $('hide-sidebar'), showSidebar: $('show-sidebar'), newNote: $('new-note'), emptyNew: $('empty-new-note'),
    list: $('note-list'), listEmpty: $('list-empty'), noNote: $('no-note-state'), editor: $('editor'), title: $('note-title'), body: $('note-body'),
    chips: $('template-chips'), date: $('note-date'), words: $('word-count'), toast: $('toast'), toastMessage: $('toast-message'), undo: $('undo-delete')
  };
  let notes = readNotes();
  let settings = readSettings();
  let activeId = notes[0]?.id ?? null;
  let deletedNote = null;
  let toastTimer;

  function readNotes() {
    try {
      const value = JSON.parse(localStorage.getItem(NOTES_KEY) || '[]');
      return Array.isArray(value) ? value.filter(n => n && typeof n.id === 'string').map(n => ({ id:n.id, title:String(n.title || ''), body:String(n.body || ''), updatedAt:Number(n.updatedAt) || Date.now() })) : [];
    } catch { return []; }
  }
  function readSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}');
      return { ...defaults, ...saved, font: saved.font === 'sans' ? 'sans' : 'serif', size: Math.max(14, Math.min(32, Number(saved.size) || 18)), bold: !!saved.bold, italic: !!saved.italic, underline: !!saved.underline };
    } catch { return { ...defaults }; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { showToast('Could not save. Your browser storage may be full or unavailable.', false); return false; }
  }
  function persistNotes() { save(NOTES_KEY, notes); }
  function persistSettings() { save(SETTINGS_KEY, settings); }
  function activeNote() { return notes.find(note => note.id === activeId) || null; }
  function makeId() { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`; }
  function formatDate(timestamp) {
    return new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(timestamp));
  }
  function previewTitle(note) { return note.title.trim() || 'Untitled'; }
  function applySettings() {
    const font = settings.font === 'sans' ? 'Roboto, Arial, sans-serif' : '"Times New Roman", Tinos, serif';
    ui.editor.style.setProperty('--note-font', font);
    ui.editor.style.setProperty('--note-size', `${settings.size}px`);
    ui.editor.style.setProperty('--note-weight', settings.bold ? '700' : '400');
    ui.editor.style.setProperty('--note-style', settings.italic ? 'italic' : 'normal');
    ui.editor.style.setProperty('--note-decoration', settings.underline ? 'underline' : 'none');
    ui.size.textContent = `${settings.size} px`;
    ui.font.value = settings.font;
    [[ui.bold, settings.bold], [ui.italic, settings.italic], [ui.underline, settings.underline]].forEach(([button, on]) => button.setAttribute('aria-pressed', String(on)));
  }
  function renderList() {
    ui.list.replaceChildren();
    const query = ui.search.value.trim().toLocaleLowerCase();
    const visible = notes.filter(note => `${note.title}\n${note.body}`.toLocaleLowerCase().includes(query)).sort((a,b) => b.updatedAt - a.updatedAt);
    ui.listEmpty.hidden = visible.length > 0;
    ui.listEmpty.textContent = query && notes.length ? 'No notes match your search.' : 'No notes yet. Create one to get started.';
    for (const note of visible) {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'note-tab'; button.setAttribute('aria-current', String(note.id === activeId));
      const icon = document.createElement('span'); icon.className = 'material-symbols-outlined'; icon.setAttribute('aria-hidden','true'); icon.textContent = 'description';
      const title = document.createElement('span'); title.className = 'note-tab-title'; title.textContent = previewTitle(note);
      const date = document.createElement('span'); date.className = 'note-tab-date'; date.textContent = new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric'}).format(new Date(note.updatedAt));
      button.append(icon,title,date); button.addEventListener('click', () => openNote(note.id)); ui.list.append(button);
    }
  }
  function renderEditor() {
    const note = activeNote();
    const hasNote = !!note;
    ui.noNote.hidden = hasNote; ui.editor.hidden = !hasNote; ui.delete.disabled = !hasNote;
    if (!note) { ui.title.value = ''; ui.body.value = ''; ui.chips.hidden = true; ui.date.textContent = ''; ui.words.textContent = '0 words'; return; }
    ui.title.value = note.title; ui.body.value = note.body; ui.date.textContent = `Edited ${formatDate(note.updatedAt)}`;
    ui.chips.hidden = !!note.body.trim(); updateWordCount(); applySettings();
  }
  function render() { renderList(); renderEditor(); ui.clearSearch.hidden = !ui.search.value; }
  function openNote(id) { activeId = id; render(); }
  function createNote() {
    const note = { id: makeId(), title: '', body: '', updatedAt: Date.now() };
    notes.unshift(note); activeId = note.id; persistNotes(); render(); ui.title.focus();
  }
  function updateActive(field, value) {
    const note = activeNote(); if (!note) return;
    note[field] = value; note.updatedAt = Date.now();
    persistNotes();
    if (field === 'body') { ui.chips.hidden = !!value.trim(); updateWordCount(); }
    ui.date.textContent = `Edited ${formatDate(note.updatedAt)}`;
    renderList();
  }
  function updateWordCount() {
    const words = ui.body.value.trim().match(/\S+/g)?.length || 0;
    ui.words.textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
  }
  function showToast(message, undoable) {
    clearTimeout(toastTimer); ui.toastMessage.textContent = message; ui.undo.hidden = !undoable; ui.toast.hidden = false;
    toastTimer = setTimeout(() => { ui.toast.hidden = true; if (undoable) deletedNote = null; }, undoable ? 7000 : 5000);
  }
  function deleteActive() {
    const note = activeNote(); if (!note) return;
    deletedNote = { note: { ...note }, index: notes.findIndex(n => n.id === note.id) };
    notes = notes.filter(n => n.id !== note.id); activeId = notes[0]?.id ?? null; persistNotes(); render(); showToast('Note deleted.', true);
  }

  ui.newNote.addEventListener('click', createNote); ui.emptyNew.addEventListener('click', createNote);
  ui.title.addEventListener('input', () => updateActive('title', ui.title.value));
  ui.body.addEventListener('input', () => updateActive('body', ui.body.value));
  ui.search.addEventListener('input', renderList);
  ui.clearSearch.addEventListener('click', () => { ui.search.value = ''; renderList(); ui.clearSearch.hidden = true; ui.search.focus(); });
  ui.font.addEventListener('change', () => { settings.font = ui.font.value; applySettings(); persistSettings(); });
  ui.sizeDown.addEventListener('click', () => { settings.size = Math.max(14, settings.size - 1); applySettings(); persistSettings(); });
  ui.sizeUp.addEventListener('click', () => { settings.size = Math.min(32, settings.size + 1); applySettings(); persistSettings(); });
  [[ui.bold,'bold'],[ui.italic,'italic'],[ui.underline,'underline']].forEach(([button,key]) => button.addEventListener('click', () => { settings[key] = !settings[key]; applySettings(); persistSettings(); }));
  ui.delete.addEventListener('click', deleteActive);
  ui.undo.addEventListener('click', () => {
    if (!deletedNote) return;
    notes.splice(Math.min(deletedNote.index, notes.length), 0, deletedNote.note); activeId = deletedNote.note.id; deletedNote = null;
    clearTimeout(toastTimer); ui.toast.hidden = true; persistNotes(); render();
  });
  ui.hideSidebar.addEventListener('click', () => { ui.sidebar.hidden = true; ui.showSidebar.hidden = false; });
  ui.showSidebar.addEventListener('click', () => { ui.sidebar.hidden = false; ui.showSidebar.hidden = true; });
  ui.chips.addEventListener('click', event => {
    const button = event.target.closest('button[data-template]'); if (!button) return;
    const templates = {
      meeting: 'Meeting notes\n\nDate:\nAttendees:\n\nAgenda\n• \n\nNotes\n• \n\nNext steps\n• ',
      todo: 'To-do list\n\n☐ \n☐ \n☐ ',
      journal: 'Today\n\nWhat is on my mind?\n\n\nOne thing I am grateful for:\n'
    };
    const note = activeNote(); if (!note || note.body.trim()) return;
    ui.body.value = templates[button.dataset.template]; updateActive('body', ui.body.value); ui.body.focus();
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); ui.search.focus(); }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'n') { event.preventDefault(); createNote(); }
  });

  applySettings(); render();
})();
