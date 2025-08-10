import OpenAI from 'openai'

const backend = process.env.VECTOR_BACKEND || 'none'

export async function embedTexts(texts) {
  const apiKey = process.env.OPENAI_API_KEY
  if (!apiKey) return texts.map(() => [])
  const client = new OpenAI({ apiKey })
  const res = await client.embeddings.create({
    model: 'text-embedding-3-small',
    input: texts
  })
  return res.data.map(d => d.embedding)
}

// Hybrid search stub: if VECTOR_BACKEND === 'none', we fall back to DB LIKE filters.
// Real deployments should push embeddings into Pinecone/OpenSearch and query there.
export async function semanticSearch(queryEmbedding, k = 10) {
  switch (backend) {
    case 'pinecone':
      // TODO: Implement pinecone vector search here using PINECONE_API_KEY
      return []
    case 'opensearch':
      // TODO: Implement OpenSearch kNN query against vector field
      return []
    default:
      return []
  }
}
