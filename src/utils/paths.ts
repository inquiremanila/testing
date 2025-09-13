/**
 * Centralized Path Configuration 
 * Clean URLs for users, organized file structure for developers
 */

// Clean URLs (what users see)
export const paths = {
  // Root paths
  home: '/',

  // Who We Serve section (business services) - Clean URLs
  whoweserve: {
    // Business Automation services
    businessAutomation: {
      listing: '/business-automation',
      sales: '/business-automation/sales-process-automation',
      marketing: '/business-automation/marketing-automation', 
      customerService: '/business-automation/customer-service-automation',
      hr: '/business-automation/hr-automation',
      finance: '/business-automation/finance-automation',
      operations: '/business-automation/operations-automation'
    },
    // Main development services
    mobileApp: '/mobile-application-development',
    webApp: '/web-application-development', 
    webDevelopment: '/web-development',
    seoSolutions: '/seo-solutions'
  },

  // Resources section - Clean URLs
  resources: {
    // Articles
    articles: {
      listing: '/articles',
      item: (slug: string) => `/articles/${slug}`
    },
    // Events  
    events: {
      listing: '/events',
      item: (slug: string) => `/events/${slug}`
    },
    // Other resources
    volunteer: '/volunteer-with-us'
  },

  // About/Company section - Clean URLs
  aboutTepa: {
    learn: '/learn-about-tepa',
    investors: '/investors',
    
    // Careers subsection
    careers: {
      listing: '/careers',
      item: (slug: string) => `/careers/${slug}`
    },
    
    // Contact Us subsection - All forms
    contact: {
      sales: '/contact-us/sales',
      support: '/contact-us/support',
      eventHosting: '/contact-us/event-hosting',
      investors: '/contact-us/investors',
      careers: '/contact-us/careers'
    }
  }
};

// File structure mapping (for build organization)
const FILE_BASE = '/navigation-menu';
export const filePaths = {
  whoweserve: {
    businessAutomation: {
      listing: `${FILE_BASE}/whoweserve/business-automation`,
      sales: `${FILE_BASE}/whoweserve/business-automation/sales-process-automation`,
      marketing: `${FILE_BASE}/whoweserve/business-automation/marketing-automation`, 
      customerService: `${FILE_BASE}/whoweserve/business-automation/customer-service-automation`,
      hr: `${FILE_BASE}/whoweserve/business-automation/hr-automation`,
      finance: `${FILE_BASE}/whoweserve/business-automation/finance-automation`,
      operations: `${FILE_BASE}/whoweserve/business-automation/operations-automation`
    },
    mobileApp: `${FILE_BASE}/whoweserve/mobile-application-development`,
    webApp: `${FILE_BASE}/whoweserve/web-application-development`, 
    webDevelopment: `${FILE_BASE}/whoweserve/web-development`,
    seoSolutions: `${FILE_BASE}/whoweserve/seo-solutions`
  },
  resources: {
    articles: {
      listing: `${FILE_BASE}/resources/articles/articles`,
      item: (slug: string) => `${FILE_BASE}/resources/articles/${slug}`
    },
    events: {
      listing: `${FILE_BASE}/resources/events/events`,
      item: (slug: string) => `${FILE_BASE}/resources/events/${slug}`
    },
    volunteer: `${FILE_BASE}/resources/volunteer-with-us`
  },
  aboutTepa: {
    learn: `${FILE_BASE}/about-tepa/learn-about-tepa`,
    investors: `${FILE_BASE}/about-tepa/investors`,
    careers: {
      listing: `${FILE_BASE}/about-tepa/careers/careers`,
      item: (slug: string) => `${FILE_BASE}/about-tepa/careers/${slug}`
    },
    contact: {
      sales: `${FILE_BASE}/about-tepa/contact-us/sales`,
      support: `${FILE_BASE}/about-tepa/contact-us/support`,
      eventHosting: `${FILE_BASE}/about-tepa/contact-us/event-hosting`,
      investors: `${FILE_BASE}/about-tepa/contact-us/investors`,
      careers: `${FILE_BASE}/about-tepa/contact-us/careers`
    }
  }
};

// Helper function to get all static routes (clean URLs)
export const getAllStaticRoutes = () => [
  paths.home,
  paths.whoweserve.businessAutomation.listing,
  paths.whoweserve.businessAutomation.sales,
  paths.whoweserve.businessAutomation.marketing,
  paths.whoweserve.businessAutomation.customerService,
  paths.whoweserve.businessAutomation.hr,
  paths.whoweserve.businessAutomation.finance,
  paths.whoweserve.businessAutomation.operations,
  paths.whoweserve.mobileApp,
  paths.whoweserve.webApp,
  paths.whoweserve.webDevelopment,
  paths.whoweserve.seoSolutions,
  paths.resources.articles.listing,
  paths.resources.events.listing,
  paths.resources.volunteer,
  paths.aboutTepa.learn,
  paths.aboutTepa.investors,
  paths.aboutTepa.careers.listing,
  paths.aboutTepa.contact.sales,
  paths.aboutTepa.contact.support,
  paths.aboutTepa.contact.eventHosting,
  paths.aboutTepa.contact.investors,
  paths.aboutTepa.contact.careers
];

// Helper functions for dynamic routes (clean URLs)
export const getDynamicRoutes = (content: {
  articles: { slug: string }[];
  events: { slug: string }[];
  careers: { slug: string }[];
}) => ({
  articles: content.articles.map(article => paths.resources.articles.item(article.slug)),
  events: content.events.map(event => paths.resources.events.item(event.slug)),
  careers: content.careers.map(job => paths.aboutTepa.careers.item(job.slug))
});

// Helper function to get file paths for build (hierarchical structure)
export const getFilePaths = () => ({
  static: [
    filePaths.whoweserve.businessAutomation.listing,
    filePaths.whoweserve.businessAutomation.sales,
    filePaths.whoweserve.businessAutomation.marketing,
    filePaths.whoweserve.businessAutomation.customerService,
    filePaths.whoweserve.businessAutomation.hr,
    filePaths.whoweserve.businessAutomation.finance,
    filePaths.whoweserve.businessAutomation.operations,
    filePaths.whoweserve.mobileApp,
    filePaths.whoweserve.webApp,
    filePaths.whoweserve.webDevelopment,
    filePaths.whoweserve.seoSolutions,
    filePaths.resources.articles.listing,
    filePaths.resources.events.listing,
    filePaths.resources.volunteer,
    filePaths.aboutTepa.learn,
    filePaths.aboutTepa.investors,
    filePaths.aboutTepa.careers.listing,
    filePaths.aboutTepa.contact.sales,
    filePaths.aboutTepa.contact.support,
    filePaths.aboutTepa.contact.eventHosting,
    filePaths.aboutTepa.contact.investors,
    filePaths.aboutTepa.contact.careers
  ],
  dynamic: (content: { articles: { slug: string }[]; events: { slug: string }[]; careers: { slug: string }[] }) => ({
    articles: content.articles.map(article => filePaths.resources.articles.item(article.slug)),
    events: content.events.map(event => filePaths.resources.events.item(event.slug)),
    careers: content.careers.map(job => filePaths.aboutTepa.careers.item(job.slug))
  })
});

// URL to file path mapping for vite-react-ssg
export const urlToFilePath = (url: string): string => {
  // Map clean URLs to hierarchical file paths
  const mappings: Record<string, string> = {
    // Business Automation
    '/business-automation': filePaths.whoweserve.businessAutomation.listing,
    '/business-automation/sales-process-automation': filePaths.whoweserve.businessAutomation.sales,
    '/business-automation/marketing-automation': filePaths.whoweserve.businessAutomation.marketing,
    '/business-automation/customer-service-automation': filePaths.whoweserve.businessAutomation.customerService,
    '/business-automation/hr-automation': filePaths.whoweserve.businessAutomation.hr,
    '/business-automation/finance-automation': filePaths.whoweserve.businessAutomation.finance,
    '/business-automation/operations-automation': filePaths.whoweserve.businessAutomation.operations,
    
    // Main Services
    '/mobile-application-development': filePaths.whoweserve.mobileApp,
    '/web-application-development': filePaths.whoweserve.webApp,
    '/web-development': filePaths.whoweserve.webDevelopment,
    '/seo-solutions': filePaths.whoweserve.seoSolutions,
    
    // Resources
    '/articles': filePaths.resources.articles.listing,
    '/events': filePaths.resources.events.listing,
    '/volunteer-with-us': filePaths.resources.volunteer,
    
    // About/Company
    '/learn-about-tepa': filePaths.aboutTepa.learn,
    '/investors': filePaths.aboutTepa.investors,
    '/careers': filePaths.aboutTepa.careers.listing,
    '/contact-us/sales': filePaths.aboutTepa.contact.sales,
    '/contact-us/support': filePaths.aboutTepa.contact.support,
    '/contact-us/event-hosting': filePaths.aboutTepa.contact.eventHosting,
    '/contact-us/investors': filePaths.aboutTepa.contact.investors,
    '/contact-us/careers': filePaths.aboutTepa.contact.careers
  };
  
  // Handle dynamic routes
  if (url.startsWith('/articles/')) {
    const slug = url.replace('/articles/', '');
    return filePaths.resources.articles.item(slug);
  }
  if (url.startsWith('/events/')) {
    const slug = url.replace('/events/', '');
    return filePaths.resources.events.item(slug);
  }
  if (url.startsWith('/careers/')) {
    const slug = url.replace('/careers/', '');
    return filePaths.aboutTepa.careers.item(slug);
  }
  
  return mappings[url] || url;
};

export default paths;