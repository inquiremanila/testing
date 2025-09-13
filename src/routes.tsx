/**
 * SSG Routes Configuration for vite-react-ssg
 * This file defines all routes that should be pre-rendered as static HTML
 */

import type { RouteRecord } from 'vite-react-ssg'
import Layout from './Layout'
import PageWrapper from './components/PageWrapper'

// Import all page components
import { HomePage } from './pages/HomePage'
import { BusinessAutomationPage } from './pages/BusinessAutomationPage'
import { MobileAppDevelopmentPage } from './pages/MobileAppDevelopmentPage'
import { WebApplicationDevelopmentPage } from './pages/WebApplicationDevelopmentPage'
import { WebsiteDevelopmentPage } from './pages/WebsiteDevelopmentPage'
import { SEOServicesPage } from './pages/SEOServicesPage'
import { SalesAutomationPage } from './pages/SalesAutomationPage'
import { MarketingAutomationPage } from './pages/MarketingAutomationPage'
import { SupportAutomationPage } from './pages/SupportAutomationPage'
import { HRAutomationPage } from './pages/HRAutomationPage'
import { FinanceAutomationPage } from './pages/FinanceAutomationPage'
import { InventoryAutomationPage } from './pages/InventoryAutomationPage'
import { AboutPage } from './pages/AboutPage'
import { CareersPage } from './forms/form3-careers-page'
import { EventsPage } from './pages/EventsPage'
import { ArticlesPage } from './pages/ArticlesPage'
import { InvestorsPage } from './pages/InvestorsPage'
import { VolunteerPage } from './pages/VolunteerPage'
import { ContactSalesPage } from './pages/ContactSalesPage'
import { ContactSupportPage } from './pages/ContactSupportPage'
import { ContactEventHostPage } from './pages/ContactEventHostPage'
import { ContactInvestorPage } from './pages/ContactInvestorPage'
import { ContactCareersPage } from './pages/ContactCareersPage'
import { ArticlePage } from './pages/ArticlePage'
import { EventPage } from './forms/form4-event-registration'
import { JobPage } from './pages/JobPage'
import { NotFoundPage } from './pages/NotFoundPage'

// Import content data for static path generation
import { allContent } from './utils/seo1-data-sources'
import { paths } from './utils/paths'

export const routes: RouteRecord[] = [
  {
    path: '/',
    element: <Layout />,
    children: [
      // Homepage
      {
        index: true,
        Component: () => <PageWrapper Component={HomePage} />,
      },

      // Who We Serve - Main Services
      {
        path: paths.whoweserve.businessAutomation.listing.slice(1), // Remove leading slash
        Component: () => <PageWrapper Component={BusinessAutomationPage} />,
      },
      {
        path: paths.whoweserve.mobileApp.slice(1),
        Component: () => <PageWrapper Component={MobileAppDevelopmentPage} />,
      },
      {
        path: paths.whoweserve.webApp.slice(1),
        Component: () => <PageWrapper Component={WebApplicationDevelopmentPage} />,
      },
      {
        path: paths.whoweserve.webDevelopment.slice(1),
        Component: () => <PageWrapper Component={WebsiteDevelopmentPage} />,
      },
      {
        path: paths.whoweserve.seoSolutions.slice(1),
        Component: () => <PageWrapper Component={SEOServicesPage} />,
      },

      // Who We Serve - Automation Sub-services
      {
        path: paths.whoweserve.businessAutomation.sales.slice(1),
        Component: () => <PageWrapper Component={SalesAutomationPage} />,
      },
      {
        path: paths.whoweserve.businessAutomation.marketing.slice(1),
        Component: () => <PageWrapper Component={MarketingAutomationPage} />,
      },
      {
        path: paths.whoweserve.businessAutomation.customerService.slice(1),
        Component: () => <PageWrapper Component={SupportAutomationPage} />,
      },
      {
        path: paths.whoweserve.businessAutomation.hr.slice(1),
        Component: () => <PageWrapper Component={HRAutomationPage} />,
      },
      {
        path: paths.whoweserve.businessAutomation.finance.slice(1),
        Component: () => <PageWrapper Component={FinanceAutomationPage} />,
      },
      {
        path: paths.whoweserve.businessAutomation.operations.slice(1),
        Component: () => <PageWrapper Component={InventoryAutomationPage} />,
      },

      // About Tepa Pages
      {
        path: paths.aboutTepa.learn.slice(1),
        Component: AboutPage,
      },
      {
        path: paths.aboutTepa.careers.listing.slice(1),
        Component: CareersPage,
      },
      {
        path: paths.aboutTepa.investors.slice(1),
        Component: InvestorsPage,
      },

      // Resources Pages
      {
        path: paths.resources.volunteer.slice(1),
        Component: VolunteerPage,
      },
      {
        path: paths.resources.events.listing.slice(1),
        Component: EventsPage,
      },
      {
        path: paths.resources.articles.listing.slice(1),
        Component: ArticlesPage,
      },


      // Contact Us - All forms
      {
        path: paths.aboutTepa.contact.sales.slice(1),
        Component: () => <PageWrapper Component={ContactSalesPage} />,
      },
      {
        path: paths.aboutTepa.contact.support.slice(1),
        Component: () => <PageWrapper Component={ContactSupportPage} />,
      },
      {
        path: paths.aboutTepa.contact.eventHosting.slice(1),
        Component: () => <PageWrapper Component={ContactEventHostPage} />,
      },
      {
        path: paths.aboutTepa.contact.investors.slice(1),
        Component: () => <PageWrapper Component={ContactInvestorPage} />,
      },
      {
        path: paths.aboutTepa.contact.careers.slice(1),
        Component: () => <PageWrapper Component={ContactCareersPage} />,
      },

      // Dynamic routes for articles (Resources)
      {
        path: `${paths.resources.articles.listing.slice(1)}/:slug`,
        Component: ArticlePage,
        // Generate static paths for all articles
        getStaticPaths: () => {
          return allContent.articles.map(article => paths.resources.articles.item(article.slug).slice(1))
        },
      },

      // Dynamic routes for events (Resources)
      {
        path: `${paths.resources.events.listing.slice(1)}/:slug`,
        Component: EventPage,
        // Generate static paths for all events
        getStaticPaths: () => {
          return allContent.events.map(event => paths.resources.events.item(event.slug).slice(1))
        },
      },

      // Dynamic routes for careers (About Tepa)
      {
        path: `${paths.aboutTepa.careers.listing.slice(1)}/:slug`,
        Component: JobPage,
        // Generate static paths for all job positions
        getStaticPaths: () => {
          return allContent.careers.map((job: any) => paths.aboutTepa.careers.item(job.slug).slice(1))
        },
      },

      // 404 Page
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
]