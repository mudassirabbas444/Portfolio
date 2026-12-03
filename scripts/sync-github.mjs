// Usage: npm run sync   (needs `gh auth login`; token stays local, never bundled)
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const OWNER = 'mudassirabbas444'
const gh = (path, raw = false) => {
  try {
    return execFileSync('gh', ['api', path, ...(raw ? ['-H', 'Accept: application/vnd.github.raw'] : [])], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 })
  } catch { return null }
}
const json = p => { const r = gh(p); return r ? JSON.parse(r) : null }

const repos = JSON.parse(execFileSync('gh', ['api', '--paginate', `/users/${OWNER}/repos?per_page=100`], { encoding: 'utf8' }).replace(/\]\s*\[/g, ','))
const mine = JSON.parse(execFileSync('gh', ['repo', 'list', OWNER, '--limit', '200', '--json', 'nameWithOwner'], { encoding: 'utf8' })).map(x => x.nameWithOwner)
const byName = new Map(repos.map(r => [r.name, r]))
// private repos only appear in /user/repos
for (const full of mine) { const n = full.split('/')[1]; if (!byName.has(n)) byName.set(n, json(`/repos/${full}`)) }

const TECH = { react: 'React', next: 'Next.js', 'react-native': 'React Native', expo: 'Expo', '@nestjs/core': 'NestJS', express: 'Express', fastify: 'Fastify', mongoose: 'MongoDB', '@prisma/client': 'Prisma', typeorm: 'TypeORM', pg: 'PostgreSQL', '@supabase/supabase-js': 'Supabase', firebase: 'Firebase', 'firebase-admin': 'Firebase', graphql: 'GraphQL', 'socket.io': 'Socket.io', stripe: 'Stripe', langchain: 'LangChain', '@langchain/core': 'LangChain', openai: 'OpenAI', '@anthropic-ai/sdk': 'Claude API', ai: 'Vercel AI SDK', tailwindcss: 'Tailwind CSS', redux: 'Redux', '@reduxjs/toolkit': 'Redux', zustand: 'Zustand', typescript: 'TypeScript', '@pinecone-database/pinecone': 'Pinecone', redis: 'Redis', ioredis: 'Redis' }
const PY = { fastapi: 'FastAPI', flask: 'Flask', langchain: 'LangChain', openai: 'OpenAI', anthropic: 'Claude API', langgraph: 'LangGraph', django: 'Django', chromadb: 'ChromaDB', pinecone: 'Pinecone' }

function firstParagraph(md) {
  if (!md) return ''
  const lines = md.replace(/<[^>]+>/g, '').split('\n')
  const out = []
  for (const l of lines) {
    const t = l.trim()
    if (!t || /^(#|!\[|\[!\[|```|[-*|>]|---|\d+\.)/.test(t)) { if (out.length) break; continue }
    out.push(t)
  }
  return out.join(' ').replace(/[*_`]/g, '').replace(/\s+/g, ' ').slice(0, 320)
}

function inspect(r) {
  const full = r.full_name
  const readme = gh(`/repos/${full}/readme`, true)
  const langs = Object.keys(json(`/repos/${full}/languages`) || {})
  const tech = new Set()
  const scan = (pkg) => { if (!pkg) return; try { const p = JSON.parse(pkg); for (const d of Object.keys({ ...p.dependencies, ...p.devDependencies })) if (TECH[d]) tech.add(TECH[d]) } catch {} }
  scan(gh(`/repos/${full}/contents/package.json`, true))
  const tree = json(`/repos/${full}/contents/`) || []
  const dirs = tree.filter(x => x.type === 'dir' && !/^(\.|node_modules|docs?|assets|public|test)/i.test(x.name)).map(x => x.name)
  for (const d of dirs.slice(0, 6)) scan(gh(`/repos/${full}/contents/${d}/package.json`, true))
  for (const f of ['requirements.txt', 'pyproject.toml']) { const t = gh(`/repos/${full}/contents/${f}`, true); if (t) for (const [k, v] of Object.entries(PY)) if (new RegExp(`^\\s*"?${k}\\b`, 'mi').test(t)) tech.add(v) }
  if (/react native|expo/i.test(readme || '')) tech.add('React Native')
  return { readme, langs, tech: [...tech], dirs, files: tree.map(x => x.name) }
}

const ROLE = /[-_ ]?(frontend|front-end|front|client|web|backend|back-end|back|server|api)$/i
const baseOf = n => n.replace(ROLE, '')
const roleOf = n => { const m = n.match(ROLE); if (!m) return null; return /front|client|web/i.test(m[1]) ? 'Frontend' : 'Backend' }

const groups = new Map()
for (const r of byName.values()) {
  if (!r || r.fork) continue
  const key = baseOf(r.name).toLowerCase().replace(/[-_ ]/g, '')
  const info = inspect(r)
  const g = groups.get(key) || { repos: [] }
  g.repos.push({ r, info, role: roleOf(r.name) }); groups.set(key, g)
}

const out = []
for (const g of groups.values()) {
  g.repos.sort((a, b) => (a.role === 'Frontend' ? -1 : 1) - (b.role === 'Frontend' ? -1 : 1))
  const main = g.repos.find(x => x.info.readme) || g.repos[0]
  const name = g.repos.length > 1 ? baseOf(g.repos[0].r.name) : g.repos[0].r.name
  out.push({
    id: name.toLowerCase(),
    name: name.replace(/[-_]+/g, ' ').trim(),
    description: g.repos.find(x => x.r.description)?.r.description || firstParagraph(main.info.readme),
    languages: [...new Set(g.repos.flatMap(x => x.info.langs))].slice(0, 4),
    tech: [...new Set(g.repos.flatMap(x => x.info.tech))],
    topics: [...new Set(g.repos.flatMap(x => x.r.topics || []))],
    pushedAt: g.repos.map(x => x.r.pushed_at).sort().pop(),
    stars: g.repos.reduce((s, x) => s + x.r.stargazers_count, 0),
    parts: g.repos.map(x => ({ role: x.role || 'Repo', repo: x.r.name, private: x.r.private, url: x.r.private ? null : x.r.html_url })),
    private: g.repos.every(x => x.r.private),
  })
}
out.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
writeFileSync(new URL('../src/projects.generated.json', import.meta.url), JSON.stringify(out, null, 2))
console.log(`Wrote ${out.length} projects from ${byName.size} repos`)
