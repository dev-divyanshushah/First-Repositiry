import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { industries } from '../data/industries';
import { useCases } from '../data/useCases';
import { services } from '../data/Capabilities';

const base = {
  '/': ['EI8 | Data, AI & Managed Business Operations', 'EI8 combines managed operations, offshore teams, analytics, automation, recruitment and training to help businesses work better.'],
  '/industries': ['Industry Analytics & AI Solutions | EI8', 'Explore EI8 solutions for manufacturing, financial services, retail, logistics, healthcare and other industries, built around operational needs.'],
  '/use-cases': ['Business Analytics & AI Use Cases | EI8', 'See how analytics, automation and AI can address real business challenges across industries with EI8 use cases and case examples.'],
  '/about': ['About EI8 | Data, AI & Business Technology', 'Learn about EI8’s vision and mission to make technology useful through data analytics, AI, automation and practical business solutions.'],
  '/products': ['Insigrow & Shifts Business Products | EI8', 'Explore Insigrow and Shifts by EI8, products designed to bring business information and workforce scheduling into clearer view.'],
  '/capabilities': ['Data, Analytics & AI Capabilities | EI8', 'Explore EI8 capabilities in data engineering, business intelligence, advanced analytics, process automation and AI.'],
  '/services/managed-operations': ['Managed Global Operations | EI8', 'Build global delivery capacity with EI8 for accounting, compliance, systems enablement, customer service, HR and administration.'],
  '/philosophy': ['Our Philosophy | EI8', 'Our philosophy: connect people, operations, data and technology around meaningful work and measurable progress.'],
  '/services/recruitment': ['Domestic & Offshore Recruitment | EI8', 'EI8 supports recruitment from role definition and candidate selection through onboarding and workforce compliance coordination.'],
  '/services/training': ['Workforce Training & Development | EI8', 'Build practical capabilities with EI8 role-based training and development for domestic and offshore teams.'],
  '/contact': ['Contact EI8 | Start a Conversation', 'Contact EI8 to discuss managed operations, offshore teams, analytics, recruitment, training and business technology needs.'],
  '/careers': ['Careers at EI8 | Join Our Team', 'Explore career opportunities at EI8 and join teams working across data, technology and business solutions.'],
};

const clean = (text = '', max = 155) => {
  const normalized = text.replace(/\s+/g, ' ').trim();
  return normalized.length > max ? `${normalized.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : normalized;
};
const setMeta = (name, value, attribute = 'name') => {
  let element = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) { element = document.createElement('meta'); element.setAttribute(attribute, name); document.head.appendChild(element); }
  element.setAttribute('content', value);
};

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    let [title, description] = base[pathname] || ['EI8 | Business Solutions', 'Explore business operations, analytics and technology solutions from EI8.'];
    const industryPath = pathname.match(/^\/industries\/([^/]+)$/);
    const useCasePath = pathname.match(/^\/use-cases\/([^/]+)(?:\/([^/]+))?$/);
    const capabilityPath = pathname.match(/^\/capabilities\/([^/]+)$/);
    if (industryPath) {
      const item = industries.find((entry) => entry.slug === industryPath[1]);
      if (item) { title = `${item.title} Analytics & AI Solutions | EI8`; description = clean(item.description); }
    }
    if (useCasePath) {
      const item = useCases.find((entry) => entry.slug === useCasePath[1]);
      if (item && useCasePath[2]) {
        const example = item.cases.find((entry) => entry.slug === useCasePath[2]);
        if (example) { title = `${example.title} | EI8 Use Case`; description = clean(example.summary); }
      } else if (item) { title = `${item.title} Business Use Cases | EI8`; description = clean(item.description); }
    }
    if (capabilityPath) {
      const item = services.find((entry) => entry.slug === capabilityPath[1]);
      if (item) { title = `${item.title} | EI8`; description = clean(item.cardDescription || item.description); }
    }

    const canonical = `${window.location.origin}${pathname}`;
    document.title = title;
    setMeta('description', description);
    setMeta('og:title', title, 'property');
    setMeta('og:description', description, 'property');
    setMeta('og:type', 'website', 'property');
    setMeta('og:url', canonical, 'property');
    setMeta('twitter:card', 'summary_large_image');
    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) { canonicalLink = document.createElement('link'); canonicalLink.rel = 'canonical'; document.head.appendChild(canonicalLink); }
    canonicalLink.href = canonical;

    const organizationId = `${window.location.origin}/#organization`;
    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'Organization', '@id': organizationId, name: 'EI8', url: window.location.origin, logo: `${window.location.origin}/logo512.png`, sameAs: ['https://www.linkedin.com/company/ei8/home/', 'https://www.youtube.com/@Ei8-Official', 'https://www.facebook.com/ei8official/', 'https://www.instagram.com/ei8_official'] },
        { '@type': 'WebPage', name: title, description, url: canonical, isPartOf: { '@type': 'WebSite', name: 'EI8', url: window.location.origin }, about: { '@id': organizationId } },
      ],
    };
    let jsonLd = document.getElementById('ei8-structured-data');
    if (!jsonLd) { jsonLd = document.createElement('script'); jsonLd.id = 'ei8-structured-data'; jsonLd.type = 'application/ld+json'; document.head.appendChild(jsonLd); }
    jsonLd.textContent = JSON.stringify(structuredData);
  }, [pathname]);
  return null;
}
