import { useEffect, useRef } from 'react'
import DOMPurify from 'dompurify'

// Documentation is stored as HTML, so always clean it before it reaches the page.
export const sanitize = (html) => DOMPurify.sanitize(html ?? '')

// Headings start at h2 because the page title is the h1.
const TOOLS = [
  { label: 'B', title: 'Bold', run: (exec) => exec('bold'), className: 'tool-bold' },
  { label: 'I', title: 'Italic', run: (exec) => exec('italic'), className: 'tool-italic' },
  { label: 'U', title: 'Underline', run: (exec) => exec('underline'), className: 'tool-underline' },
  { label: 'S', title: 'Strikethrough', run: (exec) => exec('strikeThrough'), className: 'tool-strike' },
  { label: 'H1', title: 'Heading', run: (exec) => exec('formatBlock', '<h2>') },
  { label: 'H2', title: 'Subheading', run: (exec) => exec('formatBlock', '<h3>') },
  { label: '¶', title: 'Paragraph', run: (exec) => exec('formatBlock', '<p>') },
  { label: '• List', title: 'Bulleted list', run: (exec) => exec('insertUnorderedList') },
  { label: '1. List', title: 'Numbered list', run: (exec) => exec('insertOrderedList') },
  {
    label: 'Link',
    title: 'Insert link',
    run: (exec) => {
      const url = window.prompt('Link URL')
      if (url) exec('createLink', url)
    },
  },
  {
    label: 'Image',
    title: 'Insert image from URL',
    run: (exec) => {
      const url = window.prompt('Image URL')
      if (url) exec('insertImage', url)
    },
  },
  { label: '</>', title: 'Code block', run: (exec) => exec('formatBlock', '<pre>') },
]

export function RichTextEditor({ value, onChange, editing }) {
  const ref = useRef(null)
  // The last HTML we emitted. Skipping it stops the caret jumping on every keystroke.
  const emitted = useRef(null)

  useEffect(() => {
    if (value === emitted.current) return
    ref.current.innerHTML = sanitize(value)
  }, [value])

  function emit() {
    emitted.current = ref.current.innerHTML
    onChange(emitted.current)
  }

  function exec(command, arg) {
    ref.current.focus()
    document.execCommand(command, false, arg)
    emit()
  }

  return (
    <div className={`rte${editing ? ' rte-editing' : ''}`}>
      {editing && (
        <div className="rte-toolbar" role="toolbar" aria-label="Formatting">
          {TOOLS.map((t) => (
            <button
              key={t.title}
              type="button"
              className={`rte-btn ${t.className ?? ''}`}
              title={t.title}
              aria-label={t.title}
              // Keep the text selection when the button is pressed.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => t.run(exec)}
            >
              {t.label}
            </button>
          ))}
        </div>
      )}
      <div
        ref={ref}
        className="rte-content"
        contentEditable={editing}
        suppressContentEditableWarning
        data-placeholder={editing ? 'Write the user guide…' : 'No documentation yet.'}
        onInput={emit}
      />
    </div>
  )
}
