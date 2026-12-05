import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Code,
  Link,
  Highlighter,
  Quote,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
  GripVertical,
  Plus,
  Trash2,
  Check,
  CheckSquare,
  Square,
  Calendar,
  Cloud,
  RefreshCw,
  User,
  Moon,
  Sun,
  Search,
  ChevronRight,
  ChevronDown,
  X,
  ExternalLink,
  FileText,
  Sparkles,
  Clock,
  Tag,
  MoreHorizontal,
  Table,
  Kanban,
  CheckCircle2,
  AlertCircle,
  Folder,
  SlidersHorizontal,
  PlusCircle,
  Bookmark,
  Home,
  Coffee,
  Share2,
  Wand2,
  AlignLeft,
  ChevronUp
} from 'lucide-react';

/* ==========================================================================
   1. THEME & CONSTANTS
   ==========================================================================
   Enhanced visual direction inspired by modern editorial studio designs:
   - Ultra-clean, airy canvas with generous line-height (~2).
   - Left slim dock / rail with primary workspace icons.
   - Refined contextual floating toolbar with "Ask AI" assistant actions.
   - Primary Accent: #0284c7 (Sky/Cyan) with soft highlight tint #e0f2fe.
   - High-contrast crisp typography in light mode; velvet dark slate in dark mode.
   ========================================================================== */

const ACCENT_PRIMARY = '#0284c7';
const ACCENT_CYAN = '#06b6d4';
const HIGHLIGHT_TINT_LIGHT = 'bg-sky-100 text-sky-950 px-1 py-0.5 rounded';
const HIGHLIGHT_TINT_DARK = 'dark:bg-sky-500/25 dark:text-sky-200';

/* ==========================================================================
   2. DATA MODEL & INITIAL STATE
   ========================================================================== */

const INITIAL_PAGES = [
  {
    id: 'page-editorial-focus',
    title: 'The Ideal Pause: Enhanced Focus & Clarity',
    subtitle: 'Deep work rhythms in high-velocity environments',
    icon: '💡',
    parentId: null,
    updatedAt: 'Edited just now',
    isDatabase: false,
    properties: {
      status: 'In Review',
      tags: ['Productivity', 'Design Systems', 'Philosophy'],
      date: 'November 2026',
    },
    blocks: [
      {
        id: 'blk-h1-1',
        type: 'h1',
        content: 'Designing for Cognitive Breathing Room',
      },
      {
        id: 'blk-p-1',
        type: 'paragraph',
        content:
          'In high-growth digital environments, velocity often gets conflated with output volume. When product teams accelerate without reflective checkpoints, cognitive fragmentation sets in. The secret to sustainable velocity is not continuous pressure, but deliberate cadence—strategic pauses built directly into the operating cadence.',
      },
      {
        id: 'blk-p-2',
        type: 'paragraph',
        content:
          '<mark class="bg-sky-100 dark:bg-sky-500/25 text-inherit px-1 py-0.5 rounded">Clarity is a compound asset: several weeks of scattered urgency often collapse into thirty minutes of well-directed execution once the core problem is cleanly isolated.</mark> When teams strip away ceremonial complexity and redundant status checks, focus naturally gravitates toward impactful architecture.',
      },
      {
        id: 'blk-callout-1',
        type: 'callout',
        calloutIcon: '✨',
        content:
          'Working Principle: Protect uninterrupted creation blocks. A single ninety-minute block of focused attention regularly yields greater compound value than an entire day fragmented by intermittent interruptions.',
      },
      {
        id: 'blk-p-3',
        type: 'paragraph',
        content:
          'Great interface architecture mirrors this philosophy. By providing generous whitespace, hairline boundaries, and contextual controls that reveal themselves only when called upon, the workspace becomes a partner in concentration rather than a competition for attention.',
      },
      {
        id: 'blk-todo-1',
        type: 'todo',
        checked: true,
        content: 'Synthesize feedback from the editorial review cycle',
      },
      {
        id: 'blk-todo-2',
        type: 'todo',
        checked: false,
        content: 'Streamline Google Drive backup protocols & real-time sync states',
      },
      {
        id: 'blk-quote-1',
        type: 'quote',
        content:
          '“Perfection is attained, not when there is nothing more to add, but when there is nothing left to take away.” — Antoine de Saint-Exupéry',
      },
    ],
  },
  {
    id: 'page-reading-list',
    title: 'Reading list',
    subtitle: 'Curated architectural & design literature',
    icon: '📚',
    parentId: null,
    updatedAt: 'Edited 2 hours ago',
    isDatabase: true,
    properties: {
      status: 'Active',
      tags: ['Reference', 'Knowledge Base'],
      date: '2026',
    },
    databaseItems: [
      {
        id: 'db-1',
        title: 'Designing Data-Intensive Applications',
        author: 'Martin Kleppmann',
        status: 'Reading',
        category: 'Architecture',
        rating: 4.9,
        targetDate: 'Dec 2026',
      },
      {
        id: 'db-2',
        title: 'Refactoring UI',
        author: 'Adam Wathan & Steve Schoger',
        status: 'Completed',
        category: 'Design',
        rating: 4.8,
        targetDate: 'May 2026',
      },
      {
        id: 'db-3',
        title: 'The Design of Everyday Things',
        author: 'Don Norman',
        status: 'Backlog',
        category: 'Design',
        rating: 4.7,
        targetDate: 'Dec 2026',
      },
      {
        id: 'db-4',
        title: 'Site Reliability Engineering',
        author: 'Google Engineering Team',
        status: 'Reading',
        category: 'DevOps',
        rating: 4.6,
        targetDate: 'Nov 2026',
      },
      {
        id: 'db-5',
        title: 'Clean Architecture',
        author: 'Robert C. Martin',
        status: 'Completed',
        category: 'Engineering',
        rating: 4.4,
        targetDate: 'Apr 2026',
      },
    ],
  },
  {
    id: 'page-strategy',
    title: 'Q4 Product Roadmap',
    subtitle: 'Strategic initiatives and platform goals',
    icon: '🎯',
    parentId: null,
    updatedAt: 'Edited yesterday',
    isDatabase: false,
    properties: {
      status: 'Planning',
      tags: ['Strategy', 'Roadmap'],
      date: 'Q4 2026',
    },
    blocks: [
      {
        id: 'blk-strat-1',
        type: 'h2',
        content: 'Core Roadmap Milestones',
      },
      {
        id: 'blk-strat-2',
        type: 'paragraph',
        content:
          'Aligning our core document authoring experience with offline-first persistence, fluid keyboard shortcuts, and seamless Google Cloud services.',
      },
    ],
  },
];

/* ==========================================================================
   3. GOOGLE SERVICE ADAPTER
   ========================================================================== */

const googleService = {
  signIn: async () => {
    await new Promise((res) => setTimeout(res, 500));
    return {
      id: 'usr-9281',
      name: 'Elena Rostova',
      email: 'elena.rostova@editorial.io',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
      token: 'oauth-token-9281',
    };
  },

  signOut: async () => {
    await new Promise((res) => setTimeout(res, 200));
    return null;
  },

  listPages: async () => {
    await new Promise((res) => setTimeout(res, 350));
    return [
      { id: 'drive-focus', name: 'The Ideal Pause.notion', modified: new Date().toISOString() },
      { id: 'drive-reading', name: 'Reading List.notion', modified: new Date().toISOString() },
    ];
  },

  savePage: async (page) => {
    await new Promise((res) => setTimeout(res, 600));
    return {
      success: true,
      fileId: `drive-${page.id}`,
      savedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  },

  createReminder: async (data) => {
    await new Promise((res) => setTimeout(res, 450));
    return {
      id: `cal-evt-${Date.now()}`,
      summary: data.title,
      start: { dateTime: data.datetime || new Date().toISOString() },
      htmlLink: 'https://calendar.google.com/calendar',
    };
  },
};

/* ==========================================================================
   4. SLASH COMMAND MENU
   ========================================================================== */

const SLASH_OPTIONS = [
  { id: 'paragraph', label: 'Text', desc: 'Plain editorial paragraph', icon: FileText },
  { id: 'h1', label: 'Heading 1', desc: 'Primary document section', icon: Heading1 },
  { id: 'h2', label: 'Heading 2', desc: 'Secondary sub-section', icon: Heading2 },
  { id: 'h3', label: 'Heading 3', desc: 'Subheading marker', icon: Heading3 },
  { id: 'todo', label: 'To-do item', desc: 'Checkable action item', icon: CheckSquare },
  { id: 'bullet', label: 'Bulleted list', desc: 'Unordered point list', icon: List },
  { id: 'number', label: 'Numbered list', desc: 'Sequential ordered list', icon: ListOrdered },
  { id: 'quote', label: 'Callout quote', desc: 'Distinguished citation', icon: Quote },
  { id: 'callout', label: 'Insight box', desc: 'Highlighted reflection block', icon: Sparkles },
  { id: 'code', label: 'Code snippet', desc: 'Formatted code block', icon: Code },
  { id: 'divider', label: 'Hairline divider', desc: 'Clean horizontal rule', icon: Square },
  { id: 'table', label: 'Data table', desc: 'Inline structural grid', icon: Table },
];

function SlashMenu({ query, onSelect, onClose, position }) {
  const [activeIdx, setActiveIdx] = useState(0);

  const filtered = useMemo(() => {
    if (!query) return SLASH_OPTIONS;
    const q = query.toLowerCase().trim();
    return SLASH_OPTIONS.filter(
      (opt) => opt.label.toLowerCase().includes(q) || opt.desc.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [filtered]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) => (prev === 0 ? Math.max(0, filtered.length - 1) : prev - 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[activeIdx]) onSelect(filtered[activeIdx].id);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [filtered, activeIdx, onSelect, onClose]);

  return (
    <div
      className="absolute z-50 w-72 max-h-80 overflow-y-auto rounded-2xl bg-white dark:bg-[#1a1b20] border border-neutral-200/90 dark:border-neutral-800 shadow-2xl p-1.5 text-xs animate-in fade-in zoom-in-95"
      style={{ top: position?.top ?? 32, left: position?.left ?? 0 }}
    >
      <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
        Insert Block
      </div>
      {filtered.length === 0 ? (
        <div className="p-3 text-center text-neutral-400">No matching blocks</div>
      ) : (
        filtered.map((item, idx) => {
          const Icon = item.icon;
          const isSelected = idx === activeIdx;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              onMouseEnter={() => setActiveIdx(idx)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                isSelected
                  ? 'bg-sky-50 text-sky-950 dark:bg-sky-500/20 dark:text-sky-100'
                  : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100/70 dark:hover:bg-neutral-800/50'
              }`}
            >
              <div
                className={`p-1.5 rounded-lg ${
                  isSelected
                    ? 'bg-sky-500 text-white'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-xs truncate">{item.label}</div>
                <div className="text-[11px] text-neutral-400 truncate">{item.desc}</div>
              </div>
            </button>
          );
        })
      )}
    </div>
  );
}

/* ==========================================================================
   5. FLOATING EDITORIAL TOOLBAR WITH "ASK AI" ASSISTANT
   ========================================================================== */

function FloatingEditorialToolbar({ position, onFormat, onAiAction }) {
  const [isAiMenuOpen, setIsAiMenuOpen] = useState(false);

  if (!position) return null;

  return (
    <div
      className="fixed z-50 flex flex-col items-center -translate-x-1/2 -translate-y-full mb-3 animate-in fade-in zoom-in-95"
      style={{ top: position.top, left: position.left }}
      onMouseDown={(e) => e.preventDefault()}
    >
      {/* AI Actions Dropdown */}
      {isAiMenuOpen && (
        <div className="mb-2 w-56 rounded-xl bg-white dark:bg-[#1f2026] border border-neutral-200 dark:border-neutral-700 shadow-2xl p-1 text-xs">
          <div className="px-2.5 py-1 font-semibold text-[10px] uppercase text-neutral-400 tracking-wider">
            AI Assistant
          </div>
          {[
            { id: 'improve', label: 'Improve writing', icon: Wand2 },
            { id: 'fix', label: 'Fix spelling & grammar', icon: Check },
            { id: 'longer', label: 'Make longer & elaborate', icon: AlignLeft },
            { id: 'shorter', label: 'Make concise', icon: ChevronUp },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => {
                  onAiAction(action.id);
                  setIsAiMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-left text-neutral-700 dark:text-neutral-200 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:text-sky-600 transition"
              >
                <Icon className="w-3.5 h-3.5 text-sky-500" />
                <span>{action.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Main floating pill toolbar matching Figma reference */}
      <div className="flex items-center gap-0.5 px-2 py-1.5 rounded-full bg-white dark:bg-[#1a1b20] text-neutral-700 dark:text-neutral-200 shadow-xl border border-neutral-200/80 dark:border-neutral-700 text-xs">
        {/* Ask AI Pill */}
        <button
          onClick={() => setIsAiMenuOpen((prev) => !prev)}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40 font-medium transition"
        >
          <Sparkles className="w-3.5 h-3.5 text-sky-500" />
          <span className="text-xs">Ask AI</span>
          <ChevronDown className="w-3 h-3 text-neutral-400" />
        </button>

        <div className="w-[1px] h-4 bg-neutral-200 dark:bg-neutral-700 mx-1" />

        {/* Formatting actions */}
        <button
          onClick={() => onFormat('bold')}
          className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition"
          title="Bold"
        >
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onFormat('italic')}
          className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition"
          title="Italic"
        >
          <Italic className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onFormat('underline')}
          className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition"
          title="Underline"
        >
          <Underline className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onFormat('strikethrough')}
          className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition"
          title="Strikethrough"
        >
          <Strikethrough className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onFormat('code')}
          className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition"
          title="Inline code"
        >
          <Code className="w-3.5 h-3.5" />
        </button>

        <div className="w-[1px] h-4 bg-neutral-200 dark:bg-neutral-700 mx-1" />

        {/* Highlight Accent */}
        <button
          onClick={() => onFormat('highlight')}
          className="p-1.5 hover:bg-sky-50 dark:hover:bg-sky-950/40 text-sky-500 rounded-full transition"
          title="Sky Highlight"
        >
          <Highlighter className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={() => onFormat('link')}
          className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition"
          title="Insert Link"
        >
          <Link className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   6. BLOCK ITEM & BLOCK EDITOR
   ========================================================================== */

function BlockItem({
  block,
  index,
  onUpdate,
  onDelete,
  onEnter,
  onSlashTrigger,
  onDragStart,
  onDragOver,
  onDrop,
}) {
  const contentRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (contentRef.current && contentRef.current.innerHTML !== block.content) {
      if (document.activeElement !== contentRef.current) {
        contentRef.current.innerHTML = block.content;
      }
    }
  }, [block.content]);

  const handleInput = (e) => {
    const html = e.currentTarget.innerHTML;
    const text = e.currentTarget.innerText;

    if (text === '/' || text.endsWith(' /')) {
      const rect = e.currentTarget.getBoundingClientRect();
      onSlashTrigger(index, text.slice(text.lastIndexOf('/') + 1), {
        top: rect.height + 6,
        left: 0,
      });
    }

    onUpdate(block.id, { content: html });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onEnter(index);
    } else if (e.key === 'Backspace') {
      const text = e.currentTarget.innerText.trim();
      if (!text || text === '') {
        e.preventDefault();
        onDelete(block.id, index);
      }
    }
  };

  const renderContent = () => {
    switch (block.type) {
      case 'h1':
        return (
          <div
            ref={contentRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 outline-none w-full mt-6 mb-3"
            placeholder="Heading 1"
          />
        );
      case 'h2':
        return (
          <div
            ref={contentRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            className="text-xl md:text-2xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 outline-none w-full mt-5 mb-2"
            placeholder="Heading 2"
          />
        );
      case 'h3':
        return (
          <div
            ref={contentRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            className="text-lg font-medium text-neutral-900 dark:text-neutral-100 outline-none w-full mt-4 mb-1.5"
            placeholder="Heading 3"
          />
        );
      case 'bullet':
        return (
          <div className="flex items-start gap-3 w-full my-1">
            <span className="text-sky-500 text-lg select-none leading-[2]">•</span>
            <div
              ref={contentRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              className="flex-1 outline-none text-[15px] md:text-base leading-[2] text-neutral-700 dark:text-neutral-300"
              placeholder="List item"
            />
          </div>
        );
      case 'number':
        return (
          <div className="flex items-start gap-3 w-full my-1">
            <span className="text-neutral-400 font-mono text-xs select-none leading-[2.2]">
              {index + 1}.
            </span>
            <div
              ref={contentRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              className="flex-1 outline-none text-[15px] md:text-base leading-[2] text-neutral-700 dark:text-neutral-300"
              placeholder="Ordered point"
            />
          </div>
        );
      case 'todo':
        return (
          <div className="flex items-start gap-3 w-full my-1">
            <button
              onClick={() => onUpdate(block.id, { checked: !block.checked })}
              className={`mt-1.5 w-4 h-4 rounded flex items-center justify-center border transition ${
                block.checked
                  ? 'bg-sky-500 border-sky-500 text-white'
                  : 'border-neutral-300 dark:border-neutral-600 hover:border-sky-400'
              }`}
            >
              {block.checked && <Check className="w-3 h-3 stroke-[3]" />}
            </button>
            <div
              ref={contentRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              className={`flex-1 outline-none text-[15px] md:text-base leading-[2] transition-colors ${
                block.checked
                  ? 'line-through text-neutral-400 dark:text-neutral-500'
                  : 'text-neutral-700 dark:text-neutral-300'
              }`}
              placeholder="To-do action"
            />
          </div>
        );
      case 'quote':
        return (
          <div className="border-l-2 border-sky-400/80 pl-4 my-3 italic text-neutral-600 dark:text-neutral-400 w-full">
            <div
              ref={contentRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              className="outline-none text-[15px] md:text-base leading-[2]"
              placeholder="Reflective citation..."
            />
          </div>
        );
      case 'callout':
        return (
          <div className="flex items-start gap-3.5 p-4 my-3 rounded-2xl bg-neutral-50 dark:bg-[#18191e] border border-neutral-200/70 dark:border-neutral-800/80 w-full shadow-xs">
            <span className="text-xl select-none mt-0.5">{block.calloutIcon || '💡'}</span>
            <div
              ref={contentRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              className="flex-1 outline-none text-[15px] md:text-base leading-[2] text-neutral-800 dark:text-neutral-200"
              placeholder="Key perspective or note..."
            />
          </div>
        );
      case 'divider':
        return (
          <div className="py-4 w-full">
            <hr className="border-t border-neutral-200/80 dark:border-neutral-800" />
          </div>
        );
      case 'code':
        return (
          <div className="my-3 p-4 rounded-xl bg-neutral-900 text-neutral-100 font-mono text-xs leading-relaxed border border-neutral-800 w-full">
            <div
              ref={contentRef}
              contentEditable
              suppressContentEditableWarning
              onInput={handleInput}
              onKeyDown={handleKeyDown}
              className="outline-none whitespace-pre-wrap"
              placeholder="// Code block"
            />
          </div>
        );
      default:
        // Standard Paragraph
        return (
          <div
            ref={contentRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleInput}
            onKeyDown={handleKeyDown}
            className="outline-none text-[15px] md:text-base leading-[2] text-neutral-700 dark:text-neutral-300 w-full font-normal"
            placeholder="Type '/' for commands..."
          />
        );
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onDragOver={onDragOver}
      onDrop={() => onDrop(index)}
      className="group relative flex items-start gap-1 py-1 rounded transition"
    >
      {/* Side Action Handles */}
      <div
        className={`absolute -left-12 top-2 flex items-center gap-0.5 transition-opacity duration-150 select-none ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <button
          onClick={() => onEnter(index)}
          className="p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition"
          title="Add block below"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <div
          draggable
          onDragStart={() => onDragStart(index)}
          className="p-1 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-grab active:cursor-grabbing transition"
          title="Drag to reorder"
        >
          <GripVertical className="w-3.5 h-3.5" />
        </div>
      </div>

      <div className="flex-1 min-w-0">{renderContent()}</div>
    </div>
  );
}

function BlockEditor({ blocks, onBlocksChange }) {
  const [slashState, setSlashState] = useState(null);
  const [floatingPos, setFloatingPos] = useState(null);
  const [draggedIdx, setDraggedIdx] = useState(null);

  useEffect(() => {
    const handleSelect = () => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.toString().trim()) {
        setFloatingPos(null);
        return;
      }
      const range = sel.getRangeAt(0);
      const rect = range.getBoundingClientRect();
      if (rect.width > 0) {
        setFloatingPos({
          top: rect.top - 10,
          left: rect.left + rect.width / 2,
        });
      }
    };

    document.addEventListener('selectionchange', handleSelect);
    return () => document.removeEventListener('selectionchange', handleSelect);
  }, []);

  const handleFormat = (type) => {
    switch (type) {
      case 'bold':
        document.execCommand('bold');
        break;
      case 'italic':
        document.execCommand('italic');
        break;
      case 'underline':
        document.execCommand('underline');
        break;
      case 'strikethrough':
        document.execCommand('strikeThrough');
        break;
      case 'code': {
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed) {
          document.execCommand(
            'insertHTML',
            false,
            `<code class="px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-xs font-mono">${sel.toString()}</code>`
          );
        }
        break;
      }
      case 'highlight': {
        const sel = window.getSelection();
        if (sel && !sel.isCollapsed) {
          document.execCommand(
            'insertHTML',
            false,
            `<mark class="bg-sky-100 dark:bg-sky-500/25 text-inherit px-1 py-0.5 rounded">${sel.toString()}</mark>`
          );
        }
        break;
      }
      case 'link': {
        const url = prompt('Enter link URL:', 'https://');
        if (url) document.execCommand('createLink', false, url);
        break;
      }
      default:
        break;
    }
    setFloatingPos(null);
  };

  const handleAiAction = (actionId) => {
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    const originalText = sel.toString();

    let transformed = originalText;
    if (actionId === 'improve') {
      transformed = `${originalText} — refined with heightened narrative clarity and precision.`;
    } else if (actionId === 'fix') {
      transformed = originalText.replace(/\s+/g, ' ').trim();
    } else if (actionId === 'longer') {
      transformed = `${originalText} Furthermore, examining this dimension reveals deeper underlying dynamics that reinforce the team's long-term objectives.`;
    } else if (actionId === 'shorter') {
      transformed = originalText.split('.')[0] + '.';
    }

    document.execCommand(
      'insertHTML',
      false,
      `<mark class="bg-sky-100 dark:bg-sky-500/25 text-inherit px-1 py-0.5 rounded">${transformed}</mark>`
    );
    setFloatingPos(null);
  };

  const handleUpdate = (id, updates) => {
    onBlocksChange(blocks.map((b) => (b.id === id ? { ...b, ...updates } : b)));
  };

  const handleDelete = (id) => {
    if (blocks.length <= 1) return;
    onBlocksChange(blocks.filter((b) => b.id !== id));
  };

  const handleInsert = (afterIdx, type = 'paragraph') => {
    const newBlk = { id: `blk-${Date.now()}`, type, content: '', checked: false };
    const list = [...blocks];
    list.splice(afterIdx + 1, 0, newBlk);
    onBlocksChange(list);
  };

  const handleSlashSelect = (commandId) => {
    if (!slashState) return;
    const { index } = slashState;
    const target = blocks[index];
    const cleaned = target.content.replace(/\/[a-zA-Z0-9]*$/, '').trim();

    const updated = {
      ...target,
      type: commandId,
      content: cleaned,
      checked: commandId === 'todo' ? false : undefined,
      calloutIcon: commandId === 'callout' ? '✨' : undefined,
    };

    const nextList = [...blocks];
    nextList[index] = updated;
    onBlocksChange(nextList);
    setSlashState(null);
  };

  return (
    <div className="relative w-full">
      <FloatingEditorialToolbar
        position={floatingPos}
        onFormat={handleFormat}
        onAiAction={handleAiAction}
      />

      <div className="space-y-1">
        {blocks.map((blk, idx) => (
          <div key={blk.id} className="relative">
            <BlockItem
              block={blk}
              index={idx}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              onEnter={handleInsert}
              onSlashTrigger={(index, query, position) => setSlashState({ index, query, position })}
              onDragStart={(index) => setDraggedIdx(index)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(dropIdx) => {
                if (draggedIdx === null || draggedIdx === dropIdx) return;
                const copy = [...blocks];
                const [moved] = copy.splice(draggedIdx, 1);
                copy.splice(dropIdx, 0, moved);
                onBlocksChange(copy);
                setDraggedIdx(null);
              }}
            />

            {slashState && slashState.index === idx && (
              <SlashMenu
                query={slashState.query}
                position={slashState.position}
                onSelect={handleSlashSelect}
                onClose={() => setSlashState(null)}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ==========================================================================
   7. DATABASE VIEW (TABLE & BOARD)
   ========================================================================== */

function DatabaseView({ page, onUpdateDatabase }) {
  const [viewMode, setViewMode] = useState('table');
  const [filterQuery, setFilterQuery] = useState('');
  const items = page.databaseItems || [];

  const filtered = useMemo(() => {
    return items.filter(
      (it) =>
        it.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
        it.author.toLowerCase().includes(filterQuery.toLowerCase())
    );
  }, [items, filterQuery]);

  const handleAdd = (status = 'Backlog') => {
    const newItem = {
      id: `db-${Date.now()}`,
      title: 'New Publication',
      author: 'Author Name',
      status,
      category: 'Design',
      rating: 4.8,
      targetDate: '2026',
    };
    onUpdateDatabase([...items, newItem]);
  };

  const handleUpdateItem = (id, updates) => {
    onUpdateDatabase(items.map((it) => (it.id === id ? { ...it, ...updates } : it)));
  };

  return (
    <div className="w-full mt-6 space-y-4">
      {/* Switcher Bar */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 dark:border-neutral-800 pb-3">
        <div className="flex items-center gap-1 p-1 bg-neutral-100 dark:bg-[#1a1b20] rounded-xl">
          <button
            onClick={() => setViewMode('table')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              viewMode === 'table'
                ? 'bg-white dark:bg-[#25262c] text-neutral-900 dark:text-white shadow-xs'
                : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <Table className="w-3.5 h-3.5" />
            <span>Table</span>
          </button>
          <button
            onClick={() => setViewMode('board')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              viewMode === 'board'
                ? 'bg-white dark:bg-[#25262c] text-neutral-900 dark:text-white shadow-xs'
                : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
            }`}
          >
            <Kanban className="w-3.5 h-3.5" />
            <span>Board</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-neutral-400" />
            <input
              type="text"
              placeholder="Filter items..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className="pl-8 pr-3 py-1 text-xs rounded-lg bg-neutral-50 dark:bg-[#16171b] border border-neutral-200 dark:border-neutral-800 outline-none focus:border-sky-500 w-44"
            />
          </div>
          <button
            onClick={() => handleAdd()}
            className="flex items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg bg-sky-500 hover:bg-sky-600 text-white transition shadow-xs"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Row</span>
          </button>
        </div>
      </div>

      {viewMode === 'table' ? (
        <div className="border border-neutral-200/90 dark:border-neutral-800 rounded-2xl overflow-hidden bg-white dark:bg-[#15161a]">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-[#191a20] text-neutral-500 font-medium">
                <th className="py-2.5 px-4 w-1/3">Title</th>
                <th className="py-2.5 px-4">Author</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4">Category</th>
                <th className="py-2.5 px-4">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-neutral-50/60 dark:hover:bg-[#18191f]">
                  <td className="py-2.5 px-4 font-medium text-neutral-900 dark:text-neutral-100">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => handleUpdateItem(item.id, { title: e.target.value })}
                      className="bg-transparent outline-none w-full"
                    />
                  </td>
                  <td className="py-2.5 px-4 text-neutral-600 dark:text-neutral-400">
                    <input
                      type="text"
                      value={item.author}
                      onChange={(e) => handleUpdateItem(item.id, { author: e.target.value })}
                      className="bg-transparent outline-none w-full"
                    />
                  </td>
                  <td className="py-2.5 px-4">
                    <select
                      value={item.status}
                      onChange={(e) => handleUpdateItem(item.id, { status: e.target.value })}
                      className="text-xs px-2 py-0.5 rounded-full border border-neutral-200 dark:border-neutral-700 bg-transparent outline-none cursor-pointer"
                    >
                      <option value="Backlog">Backlog</option>
                      <option value="Reading">Reading</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                  <td className="py-2.5 px-4 text-neutral-500">{item.category}</td>
                  <td className="py-2.5 px-4 text-amber-500 font-medium">★ {item.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Backlog', 'Reading', 'Completed'].map((col) => {
            const colItems = filtered.filter((i) => i.status === col);
            return (
              <div
                key={col}
                className="p-3 rounded-2xl bg-neutral-50/70 dark:bg-[#16171b] border border-neutral-200/80 dark:border-neutral-800 min-h-[300px] flex flex-col"
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-neutral-200/60 dark:border-neutral-800 text-xs font-medium">
                  <span>{col}</span>
                  <span className="text-neutral-400 font-mono">{colItems.length}</span>
                </div>
                <div className="space-y-2 flex-1">
                  {colItems.map((c) => (
                    <div
                      key={c.id}
                      className="p-3 rounded-xl bg-white dark:bg-[#1e1f25] border border-neutral-200/80 dark:border-neutral-700/60 shadow-xs"
                    >
                      <div className="text-xs font-medium text-neutral-900 dark:text-neutral-100">
                        {c.title}
                      </div>
                      <div className="text-[11px] text-neutral-400 mt-0.5">{c.author}</div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
   8. SLIM ICON DOCK & EXPANDABLE SIDEBAR
   ========================================================================== */

function SlimLeftDock({
  onTogglePageList,
  isPageListOpen,
  isDarkMode,
  onToggleDarkMode,
  onSelectReadingList,
  onSelectDoc,
}) {
  return (
    <aside className="w-14 flex flex-col items-center justify-between py-4 border-r border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-[#121316] select-none z-20">
      {/* Top Logo Glyph */}
      <div className="flex flex-col items-center gap-5">
        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-sky-500 to-cyan-400 flex items-center justify-center text-white shadow-xs">
          <Sparkles className="w-4 h-4" />
        </div>

        {/* Primary Rail Actions */}
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={onSelectDoc}
            className="p-2 rounded-xl text-neutral-500 hover:text-sky-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            title="Document editor"
          >
            <Home className="w-4 h-4" />
          </button>
          <button
            onClick={onTogglePageList}
            className={`p-2 rounded-xl transition ${
              isPageListOpen
                ? 'bg-sky-50 dark:bg-sky-950/40 text-sky-600'
                : 'text-neutral-500 hover:text-sky-600 hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
            title="Workspace pages"
          >
            <Folder className="w-4 h-4" />
          </button>
          <button
            onClick={onSelectReadingList}
            className="p-2 rounded-xl text-neutral-500 hover:text-sky-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            title="Reading list database"
          >
            <Coffee className="w-4 h-4" />
          </button>
          <button
            className="p-2 rounded-xl text-neutral-500 hover:text-sky-600 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
            title="Bookmarks"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bottom Mode Switcher */}
      <div className="flex flex-col items-center gap-2">
        <button
          onClick={onToggleDarkMode}
          className="p-2 rounded-xl text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          title="Toggle theme"
        >
          {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
}

function PageHierarchyDrawer({
  isOpen,
  onClose,
  pages,
  activePageId,
  onSelectPage,
  onNewPage,
}) {
  if (!isOpen) return null;

  return (
    <div className="w-60 border-r border-neutral-200/80 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#15161b] flex flex-col p-3 z-10 animate-in slide-in-from-left-4 duration-150">
      <div className="flex items-center justify-between pb-3 mb-2 border-b border-neutral-200/70 dark:border-neutral-800">
        <span className="text-xs font-semibold uppercase text-neutral-400 tracking-wider">
          Workspace Pages
        </span>
        <button
          onClick={() => onNewPage()}
          className="p-1 rounded-md text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
          title="New document"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 space-y-1 overflow-y-auto">
        {pages.map((p) => {
          const isActive = p.id === activePageId;
          return (
            <button
              key={p.id}
              onClick={() => onSelectPage(p.id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs text-left transition ${
                isActive
                  ? 'bg-sky-100/80 dark:bg-sky-500/20 text-neutral-900 dark:text-white font-medium'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800/60'
              }`}
            >
              <span>{p.icon}</span>
              <span className="truncate">{p.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   9. MAIN APP SHELL
   ========================================================================== */

export default function App() {
  const [pages, setPages] = useState(INITIAL_PAGES);
  const [activeId, setActiveId] = useState('page-editorial-focus');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isPageListOpen, setIsPageListOpen] = useState(false);
  const [saveStatus, setSaveStatus] = useState('Finalize');
  const [currentUser, setCurrentUser] = useState({
    name: 'Elena Rostova',
    email: 'elena@editorial.io',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  });

  const activePage = useMemo(() => {
    return pages.find((p) => p.id === activeId) || pages[0];
  }, [pages, activeId]);

  const wordCount = useMemo(() => {
    if (!activePage || activePage.isDatabase) return 0;
    const txt = (activePage.blocks || [])
      .map((b) => b.content.replace(/<[^>]*>?/gm, ' '))
      .join(' ')
      .trim();
    return txt ? txt.split(/\s+/).filter(Boolean).length : 0;
  }, [activePage]);

  const handleBlocksChange = (newBlocks) => {
    setPages((prev) =>
      prev.map((p) =>
        p.id === activeId ? { ...p, blocks: newBlocks, updatedAt: 'Edited just now' } : p
      )
    );
  };

  const handleSave = async () => {
    setSaveStatus('Saving...');
    await googleService.savePage(activePage);
    setSaveStatus('Finalized ✓');
    setTimeout(() => setSaveStatus('Finalize'), 2000);
  };

  return (
    <div
      className={`min-h-screen flex font-sans antialiased selection:bg-sky-100 selection:text-sky-900 ${
        isDarkMode ? 'dark bg-[#121316] text-[#e5e7eb]' : 'bg-[#fafafa] text-neutral-800'
      }`}
    >
      {/* 1. Left Slim Navigation Rail */}
      <SlimLeftDock
        isPageListOpen={isPageListOpen}
        onTogglePageList={() => setIsPageListOpen((prev) => !prev)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        onSelectDoc={() => setActiveId('page-editorial-focus')}
        onSelectReadingList={() => setActiveId('page-reading-list')}
      />

      {/* 2. Expandable Pages Drawer */}
      <PageHierarchyDrawer
        isOpen={isPageListOpen}
        onClose={() => setIsPageListOpen(false)}
        pages={pages}
        activePageId={activeId}
        onSelectPage={setActiveId}
        onNewPage={() => {
          const newP = {
            id: `p-${Date.now()}`,
            title: 'Untitled Essay',
            icon: '📄',
            updatedAt: 'Edited just now',
            isDatabase: false,
            blocks: [
              { id: `b-${Date.now()}-1`, type: 'h1', content: 'New Chapter' },
              { id: `b-${Date.now()}-2`, type: 'paragraph', content: 'Begin drafting here...' },
            ],
          };
          setPages((prev) => [...prev, newP]);
          setActiveId(newP.id);
        }}
      />

      {/* 3. Main Workspace Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-[#141519]">
        {/* Top Header matching Figma reference */}
        <header className="h-16 border-b border-neutral-100 dark:border-neutral-800/80 px-6 md:px-12 flex items-center justify-between">
          {/* Document Title Pill */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100/80 dark:bg-[#1c1d22] border border-neutral-200/50 dark:border-neutral-700/60 max-w-lg truncate">
            <span className="text-xs">{activePage.icon}</span>
            <span className="text-xs font-medium text-neutral-700 dark:text-neutral-200 truncate">
              {activePage.title}
            </span>
          </div>

          {/* Right Action Stack: Invite, Finalize Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => alert('Invite link copied to clipboard!')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition border border-neutral-200/70 dark:border-neutral-700/60"
            >
              <Share2 className="w-3.5 h-3.5 text-neutral-400" />
              <span>Invite</span>
            </button>

            {/* Vibrant Cyan Finalize / Action Button */}
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-cyan-500 hover:bg-cyan-600 active:scale-95 transition shadow-xs"
            >
              {saveStatus === 'Saving...' && <RefreshCw className="w-3 h-3 animate-spin" />}
              <span>{saveStatus}</span>
            </button>
          </div>
        </header>

        {/* Reading Canvas Area */}
        <main className="flex-1 overflow-y-auto px-6 sm:px-16 md:px-24 lg:px-36 py-12 flex flex-col justify-between">
          <div className="max-w-3xl w-full mx-auto">
            {activePage.isDatabase ? (
              <DatabaseView
                page={activePage}
                onUpdateDatabase={(items) =>
                  setPages((prev) =>
                    prev.map((p) => (p.id === activeId ? { ...p, databaseItems: items } : p))
                  )
                }
              />
            ) : (
              <BlockEditor
                blocks={activePage.blocks || []}
                onBlocksChange={handleBlocksChange}
              />
            )}
          </div>

          {/* Editorial Footer Pagination & Stats */}
          <footer className="max-w-3xl w-full mx-auto mt-20 pt-6 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-400 select-none">
            <div className="flex items-center gap-4">
              <span>{wordCount} words</span>
              <span>•</span>
              <span>~{Math.max(1, Math.ceil(wordCount / 200))} min read</span>
            </div>
            <div className="text-neutral-400">
              <span>Chapter 1 of 6</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
