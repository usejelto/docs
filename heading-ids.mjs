// The heading ids of a Markdown page, as goldmark's WithAutoHeadingID gives them
// (serve.go): from the raw heading source, ASCII letters and digits are kept,
// whitespace, "-" and "_" become "-", and everything else is dropped.
export function headingIds(body) {
  const used = new Set()
  for (const match of body.replace(/```[\s\S]*?```/g, '').matchAll(/^#{1,6}\s+(.+)$/gm)) {
    const base =
      match[1]
        .trim()
        .replace(/[^A-Za-z0-9 \t_-]/g, '')
        .replace(/[ \t_]/g, '-')
        .toLowerCase() || 'heading'
    let id = base
    let n = 1
    while (used.has(id)) id = `${base}-${n++}`
    used.add(id)
  }
  return used
}
