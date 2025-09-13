/**
 * Dynamic SEO Head component for individual content pages
 * This component generates SEO metadata specific to articles, events, or job listings
 */

import { SEOHead } from './seo4-head'
import { articles } from '../pages/ArticlesPage'
import { events } from '../pages/EventsPage'
import { jobPositions } from '../forms/form3-careers-page'

interface DynamicSEOHeadProps {
  type: 'article' | 'event' | 'job'
  slug: string
  fallbackTitle?: string
  fallbackDescription?: string
  fallbackKeywords?: string
}

export function DynamicSEOHead({ 
  type, 
  slug, 
  fallbackTitle = 'Tepa Solutions',
  fallbackDescription = 'Digital transformation solutions for modern businesses',
  fallbackKeywords = 'tepa solutions, digital transformation'
}: DynamicSEOHeadProps) {
  let title = fallbackTitle
  let description = fallbackDescription
  let keywords = fallbackKeywords
  let canonical = `https://tepasolutions.asia/${type === 'article' ? 'articles' : type === 'event' ? 'events' : 'careers'}/${slug}`
  let ogImage = 'https://tepasolutions.asia/images/og-tepa-solutions.jpg'
  let modifiedTime = new Date().toISOString()

  // Get content-specific metadata
  switch (type) {
    case 'article': {
      const article = articles.find(a => a.slug === slug)
      if (article) {
        title = `${article.title} | Tepa Solutions Blog`
        description = article.excerpt
        keywords = article.tags ? article.tags.join(', ') + ', tepa solutions, tech blog' : keywords
        if (article.featuredImage) {
          ogImage = article.featuredImage
        }
        if (article.date) {
          modifiedTime = new Date(article.date).toISOString()
        }
      }
      break
    }
    case 'event': {
      const event = events.find(e => e.slug === slug)
      if (event) {
        title = `${event.title} | Tepa Solutions Events`
        description = event.description
        keywords = `${event.title}, tepa solutions events, tech events, workshops`
        if (event.image) {
          ogImage = event.image
        }
        if (event.date) {
          modifiedTime = new Date(event.date).toISOString()
        }
      }
      break
    }
    case 'job': {
      const job = jobPositions.find(j => j.slug === slug)
      if (job) {
        title = `${job.title} - ${job.department} | Tepa Solutions Careers`
        description = `Join Tepa Solutions as a ${job.title}. ${job.description}`
        keywords = `${job.title}, ${job.department}, tepa solutions careers, remote jobs, tech jobs`
        if (job.postedDate) {
          modifiedTime = new Date(job.postedDate).toISOString()
        }
      }
      break
    }
  }

  return (
    <SEOHead
      title={title}
      description={description}
      keywords={keywords}
      canonical={canonical}
      ogType="article"
      ogImage={ogImage}
      author="Tepa Solutions"
      modifiedTime={modifiedTime}
    />
  )
}