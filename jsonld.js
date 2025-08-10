export function productListJsonLd(products, siteUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${siteUrl}/products/${p.slug}`
    }))
  }
}

export function productJsonLd(product, siteUrl) {
  return {
    '@context': 'https://schema.org/',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images?.[0]?.url,
    sku: product.slug,
    brand: { '@type': 'Brand', name: process.env.NEXT_PUBLIC_SITE_NAME || 'Store' },
    offers: {
      '@type': 'Offer',
      price: (product.priceCents/100).toFixed(2),
      priceCurrency: product.currency || 'USD',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/products/${product.slug}`
    }
  }
}
