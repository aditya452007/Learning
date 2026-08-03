import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogImage?: string;
  type?: 'website' | 'article' | 'course';
}

export function SEOHead({
  title = 'RGPV All Content — B.Tech CSE Handwritten Notes & Video Lectures',
  description = 'Download RGPV B.Tech Computer Science & Engineering (CSE) 100% toppers handwritten notes, solved unit-wise PYQs, video lectures, and syllabus for Semesters 1 to 8 on RGPV All Content.',
  keywords = [
    'RGPV All Content',
    'RGPV CSE Notes',
    'RGPV Handwritten Notes',
    'RGPV B.Tech Computer Science Notes',
    'RGPV Unit 1 Free Notes PDF',
    'RGPV Data Structures Notes',
    'RGPV DBMS Notes',
    'RGPV Operating Systems Notes',
    'RGPV Previous Year Questions PYQ',
    'Rajiv Gandhi Proudyogiki Vishwavidyalaya Notes',
  ],
  canonicalUrl = 'https://rgpvnotes.in',
  ogImage = 'https://rgpvnotes.in/og-image.png',
  type = 'website',
}: SEOHeadProps) {
  useEffect(() => {
    // Dynamic document title update
    document.title = title;

    // Helper to set or create meta tags dynamically
    const setMetaTag = (nameAttr: 'name' | 'property', attrValue: string, content: string) => {
      let element = document.querySelector(`meta[${nameAttr}="${attrValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(nameAttr, attrValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    // Helper to set or create canonical link tag
    const setCanonicalLink = (url: string) => {
      let element = document.querySelector('link[rel="canonical"]');
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', 'canonical');
        document.head.appendChild(element);
      }
      element.setAttribute('href', url);
    };

    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords.join(', '));
    setMetaTag('name', 'author', 'RGPV All Content Team');
    setMetaTag('name', 'robots', 'index, follow');

    // OpenGraph
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', ogImage);
    setMetaTag('property', 'og:site_name', 'RGPV All Content');

    // Twitter Card
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', ogImage);

    // Canonical
    setCanonicalLink(canonicalUrl);

    // Schema.org JSON-LD injection
    const courseSchema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${canonicalUrl}/#website`,
          url: canonicalUrl,
          name: 'RGPV All Content',
          description: description,
          inLanguage: 'en-IN',
        },
        {
          '@type': 'EducationalOccupationalProgram',
          '@id': `${canonicalUrl}/#program`,
          name: 'RGPV B.Tech Computer Science & Engineering (CSE) Notes & Lectures',
          description: 'Complete handwritten study notes, unit-wise PYQ solutions, and video tutorials on RGPV All Content.',
          educationalProgramMode: 'full-time',
          educationalCredentialAwarded: 'B.Tech Computer Science and Engineering',
          provider: {
            '@type': 'EducationalOrganization',
            name: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)',
            url: 'https://rgpv.ac.in',
          },
        },
      ],
    };

    let scriptElement = document.querySelector('script[id="rgpv-jsonld"]') as HTMLScriptElement | null;
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.id = 'rgpv-jsonld';
      scriptElement.type = 'application/ld+json';
      document.head.appendChild(scriptElement);
    }
    scriptElement.textContent = JSON.stringify(courseSchema, null, 2);
  }, [title, description, keywords, canonicalUrl, ogImage, type]);

  return null;
}
