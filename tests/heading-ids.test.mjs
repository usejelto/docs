import assert from 'node:assert/strict'
import test from 'node:test'
import { headingIds } from '../heading-ids.mjs'

// Each expected id is what goldmark renders for the heading; docs/search_test.go
// covers the renderer side.
test('heading ids match the ids goldmark renders', () => {
  const page = ['# Fix origin_not_allowed', '## `data-memory` & cookies', '## Setup', '## Setup', '## Çok iyi', '## 日本', '## See [the guide](setup/website)', '```sh', '# not a heading', '```'].join('\n')
  assert.deepEqual([...headingIds(page)], ['fix-origin-not-allowed', 'data-memory--cookies', 'setup', 'setup-1', 'ok-iyi', 'heading', 'see-the-guidesetupwebsite'])
})
