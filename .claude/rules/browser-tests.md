---
paths:
  - "tests/**"
  - "claude_scratchpad/**"
---

# Browser tests

- Look for visible text only: `page.getByText(text).filter({ visible: true })`. The pages with cards
  hold hidden copies of the same text, so a plain locator finds several or picks a hidden one.
