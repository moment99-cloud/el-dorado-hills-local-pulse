import type { AppData, DisplayItem } from '../types';

// Helper to escape XML special characters for attributes and elements, though CDATA is preferred for descriptions.
const escapeXml = (unsafe: string): string => {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
};

const createRssItem = (item: DisplayItem): string => {
  const title = escapeXml(item.title);
  const link = escapeXml(item.source);
  const guid = link; // Use source URL as a unique identifier
  const pubDate = new Date().toUTCString();

  let descriptionContent = escapeXml(item.summary);
  if (item.type === 'event') {
    const eventDate = item.date ? escapeXml(item.date) : 'Date TBD';
    const eventLocation = item.location ? escapeXml(item.location) : 'Location TBD';
    descriptionContent += `<br/><br/><b>Date:</b> ${eventDate}<br/><b>Location:</b> ${eventLocation}`;
  }

  return `
    <item>
      <title>${title}</title>
      <link>${link}</link>
      <description><![CDATA[${descriptionContent}]]></description>
      <pubDate>${pubDate}</pubDate>
      <guid isPermaLink="true">${guid}</guid>
    </item>
  `;
};

export const generateRssFeed = (data: AppData): string => {
  const siteUrl = 'https://lilcitymedia.com'; 
  const feedTitle = 'El Dorado Hills Local Pulse';
  const feedDescription = data.summary;
  const pubDate = new Date().toUTCString();
  const allItems = [...data.events, ...data.news];

  const itemsXml = allItems.map(createRssItem).join('');

  return `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(feedTitle)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(feedDescription)}</description>
    <language>en-us</language>
    <pubDate>${pubDate}</pubDate>
    <lastBuildDate>${pubDate}</lastBuildDate>
    <atom:link href="${siteUrl}/local-pulse-feed.xml" rel="self" type="application/rss+xml" />
    ${itemsXml}
  </channel>
</rss>`;
};
