import { PrismaClient } from '@prisma/client'
import { embedTexts, semanticSearch } from '@/lib/vectorAdapter'
const prisma = new PrismaClient()

function parseQuery(q='') {
  // crude signals
  const under = q.match(/under\s*\$?(\d+)/i)
  return { budget: under ? parseInt(under[1],10) : null }
}

export async function GET(req) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') || ''
  const color = searchParams.get('color') || ''
  const style = searchParams.get('style') || ''
  const { budget } = parseQuery(q)

  // baseline lexical
  let where = { AND: [] }
  if (q) where.AND.push({ OR: [{ title: { contains: q, mode: 'insensitive' } }, { description: { contains: q, mode: 'insensitive' } }] })
  if (color) where.AND.push({ colors: { contains: color, mode: 'insensitive' } })
  if (style) where.AND.push({ styleTags: { contains: style, mode: 'insensitive' } })
  if (budget) where.AND.push({ priceCents: { lte: budget * 100 } })

  const lex = await prisma.product.findMany({ where, include: { images: true }, take: 20 })

  // optional semantic rerank (stub: if no vector backend or embeddings, just return lexical)
  let products = lex
  try {
    if (q) {
      const [qEmbed] = await embedTexts([q])
      const sem = await semanticSearch(qEmbed, 20)
      // If sem returns IDs with scores, merge; else keep lex.
      // TODO: implement real merge by score. For now, keep lex.
    }
  } catch (e) {
    // ignore failures; return lexical
  }

  return Response.json({ products })
}
