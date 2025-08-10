/* eslint-disable */
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function run() {
  await prisma.product.deleteMany()
  await prisma.image.deleteMany()
  await prisma.policy.deleteMany()

  const products = [
    {
      slug: 'sofa-modern-gray-3-seater',
      title: 'Modern Gray Sofa (3-Seater)',
      description: 'A sleek, modern 3-seater with durable linen blend and kiln-dried frame. Perfect for apartments.',
      priceCents: 79900,
      currency: 'USD',
      widthCm: 210,
      depthCm: 90,
      heightCm: 80,
      weightKg: 42,
      materials: 'Linen, Solid wood, Steel',
      colors: 'gray,black',
      styleTags: 'modern,apartment,minimal',
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1582582494700-428a30a7d6c9?q=80&w=1200', alt: 'Modern gray 3-seater sofa', order: 0 }
        ]
      }
    },
    {
      slug: 'oak-dining-table-6',
      title: 'Solid Oak Dining Table (Seats 6)',
      description: 'Solid FSC-certified oak with a natural finish. Tapered legs, softly rounded edges.',
      priceCents: 109900,
      currency: 'USD',
      widthCm: 180,
      depthCm: 90,
      heightCm: 75,
      weightKg: 55,
      materials: 'FSC Oak, Natural oil',
      colors: 'oak,natural',
      styleTags: 'scandinavian,modern,wood',
      images: {
        create: [
          { url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1200', alt: 'Solid oak dining table', order: 0 }
        ]
      }
    }
  ]

  for (const p of products) {
    await prisma.product.create({ data: p })
  }

  await prisma.policy.create({
    data: { key: 'shipping', title: 'Shipping Policy', content: 'We ship within 2–5 business days. Tracking provided. Bulky items may require scheduled delivery.' }
  })
  await prisma.policy.create({
    data: { key: 'returns', title: 'Returns & Exchanges', content: '30-day returns in original packaging. For bulky items, pickup fees may apply. Contact support before returning.' }
  })

  console.log('Seeded.')
}

run().finally(() => prisma.$disconnect())
