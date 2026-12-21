import { Marked, type Tokens } from 'marked'

export interface TocItem {
  id: string
  text: string
  level: number
}

export interface ParsedGuide {
  html: string
  toc: TocItem[]
  codeBlocks: Record<string, string>
}

export function slugifyHeading(raw: string): string {
  const plain = raw
    .replace(/<[^>]+>/g, '')
    .replace(/[*_`~]/g, '')
    .trim()
    .toLowerCase()
  return plain
    .replace(/[^\p{L}\p{Nd}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function detectCodeCardMeta(code: string, lang?: string): {
  isPrompt: boolean
  badge: string
  label: string
} {
  const normalizedLang = (lang ?? '').toLowerCase()
  const lower = code.toLowerCase()

  if (lower.includes('<regras_obrigatorias>') && lower.includes('<ideia_inicial>')) {
    return { isPrompt: true, badge: 'Prompt pronto', label: 'Etapa 1 — Entrevista de descoberta' }
  }
  if (lower.includes('documento de requisitos de produto (prd)')) {
    return { isPrompt: true, badge: 'Prompt pronto', label: 'Etapa 2 — Consolidação do PRD' }
  }
  if (lower.includes('<requisitos_do_plano>')) {
    return { isPrompt: true, badge: 'Prompt pronto', label: 'Etapa 4 — Plano de tarefas e dependências' }
  }
  if (lower.includes('<regras_de_execucao>')) {
    return { isPrompt: true, badge: 'Prompt pronto', label: 'Etapa 7 — Execução iterativa controlada' }
  }
  if (normalizedLang === 'bash' || normalizedLang === 'sh' || normalizedLang === 'shell') {
    return { isPrompt: false, badge: 'Terminal', label: 'Comandos prontos para copiar' }
  }
  if (normalizedLang === 'markdown' || normalizedLang === 'md') {
    return { isPrompt: true, badge: 'Instrução', label: 'Modelo em Markdown' }
  }
  return {
    isPrompt: false,
    badge: normalizedLang ? normalizedLang.toUpperCase() : 'Trecho',
    label: 'Código'
  }
}

export function stripStaticToc(rawMarkdown: string): string {
  // Remove the top static "## Sumário" section and quick CTA link so the web reader
  // uses the interactive sidebar TOC instead, while preserving the .md file untouched.
  return rawMarkdown
    .replace(/\*\*\[Ir direto para o Passo a Passo Prático →\]\([^)]+\)\*\*\s*/g, '')
    .replace(/---\s*\n+## Sumário[\s\S]*?\n---\s*\n+/m, '\n')
}

export function parseGuideMarkdown(rawMarkdown: string): ParsedGuide {
  const cleaned = stripStaticToc(rawMarkdown)
  const toc: TocItem[] = []
  const codeBlocks: Record<string, string> = {}
  let codeIndex = 0
  let taskIndex = 0

  const marked = new Marked({
    gfm: true,
    breaks: false
  })

  const renderer = {
    heading(this: { parser: { parseInline: (tokens: Tokens.Generic[]) => string } }, { tokens, depth }: Tokens.Heading) {
      const rendered = this.parser.parseInline(tokens)
      const plain = rendered.replace(/<[^>]+>/g, '').trim()
      const id = slugifyHeading(plain)

      if (depth === 2 || depth === 3) {
        toc.push({ id, text: plain, level: depth })
      }

      if (depth === 1) {
        return `<h1 id="${id}">${rendered}</h1>\n`
      }

      return `<h${depth} id="${id}">${rendered}<a class="heading-anchor" href="#${id}" aria-label="Copiar link para ${escapeHtml(plain)}" data-anchor-id="${id}">#</a></h${depth}>\n`
    },

    code({ text, lang }: Tokens.Code) {
      const id = `code-block-${++codeIndex}`
      codeBlocks[id] = text
      const meta = detectCodeCardMeta(text, lang)
      const cardClass = meta.isPrompt ? 'code-card code-card--prompt' : 'code-card'

      return `
<div class="${cardClass}">
  <div class="code-card__header">
    <span class="code-card__meta">
      <span class="code-card__badge">${escapeHtml(meta.badge)}</span>
      <span>${escapeHtml(meta.label)}</span>
    </span>
    <button type="button" class="code-card__copy" data-copy-id="${id}" aria-label="Copiar ${escapeHtml(meta.label)}">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
      <span>Copiar</span>
    </button>
  </div>
  <pre><code>${escapeHtml(text)}</code></pre>
</div>
`
    },

    table(this: { parser: { parseInline: (tokens: Tokens.Generic[]) => string } }, token: Tokens.Table) {
      let header = '<tr>'
      for (let i = 0; i < token.header.length; i++) {
        const cell = token.header[i]
        const align = token.align[i]
        const style = align ? ` style="text-align:${align}"` : ''
        header += `<th${style}>${this.parser.parseInline(cell.tokens)}</th>`
      }
      header += '</tr>'

      let body = ''
      for (const row of token.rows) {
        body += '<tr>'
        for (let i = 0; i < row.length; i++) {
          const cell = row[i]
          const align = token.align[i]
          const style = align ? ` style="text-align:${align}"` : ''
          body += `<td${style}>${this.parser.parseInline(cell.tokens)}</td>`
        }
        body += '</tr>'
      }

      return `<div class="table-wrap"><table><thead>${header}</thead><tbody>${body}</tbody></table></div>\n`
    },

    link(this: { parser: { parseInline: (tokens: Tokens.Generic[]) => string } }, { href, title, tokens }: Tokens.Link) {
      const text = this.parser.parseInline(tokens)
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : ''
      const isExternal = /^https?:\/\//i.test(href)
      if (isExternal) {
        return `<a href="${escapeHtml(href)}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}</a>`
      }
      return `<a href="${escapeHtml(href)}"${titleAttr}>${text}</a>`
    },

    listitem(this: { parser: { parse: (tokens: Tokens.Generic[]) => string } }, item: Tokens.ListItem) {
      if (item.task) {
        const idx = taskIndex++
        const content = this.parser.parse(item.tokens).replace(/^<p>|<\/p>\n?$/g, '')
        return `<li class="task-item" data-task-item="${idx}"><input type="checkbox" class="task-checkbox" data-task-index="${idx}" ${item.checked ? 'checked' : ''} /><span>${content}</span></li>\n`
      }
      return `<li>${this.parser.parse(item.tokens)}</li>\n`
    }
  }

  marked.use({ renderer })
  const html = marked.parse(cleaned) as string

  return {
    html,
    toc,
    codeBlocks
  }
}
