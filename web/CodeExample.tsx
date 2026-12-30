import { CodeBlock, CopyButton } from '@jelto/ui'
import type { CodeLanguage } from '@jelto/ui/highlightCode'

const names: Record<CodeLanguage, string> = { text: 'Code', html: 'HTML', javascript: 'JavaScript', typescript: 'TypeScript', swift: 'Swift', csharp: 'C#', bash: 'Shell' }

export function CodeExample({ text, language, wrap = false }: { text: string; language: CodeLanguage; wrap?: boolean }) {
  return (
    <>
      <div className="docs-code-toolbar">
        <span className="docs-code-language">{names[language]}</span>
        <CopyButton text={text} label="Copy code" copiedLabel="Copied" failureLabel="Could not copy. Select the code and copy it manually." resetAfter={2000} />
      </div>
      <CodeBlock text={text} language={language} wrap={wrap} label={`${language} code example`} />
    </>
  )
}
