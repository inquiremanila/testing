#!/usr/bin/env tsx

/**
 * Extract pure content data from page files for sitemap generation
 * This script reads the page files and extracts only the data arrays
 */

import fs from 'fs';
import path from 'path';

function extractArrayFromFile(filePath: string, arrayName: string): any[] {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // Find the export statement
    const exportPattern = new RegExp(`export\\s+const\\s+${arrayName}\\s*=\\s*\\[`, 'g');
    const match = exportPattern.exec(content);
    
    if (!match) {
      console.log(`⚠️  Could not find ${arrayName} in ${filePath}`);
      return [];
    }
    
    // Find the matching closing bracket
    let startIndex = match.index + match[0].length - 1; // Position of opening [
    let bracketCount = 1;
    let endIndex = startIndex + 1;
    
    while (bracketCount > 0 && endIndex < content.length) {
      if (content[endIndex] === '[') bracketCount++;
      if (content[endIndex] === ']') bracketCount--;
      endIndex++;
    }
    
    const arrayString = content.slice(startIndex, endIndex);
    
    // Extract just the data objects (simplified approach)
    const objects = [];
    const objectMatches = arrayString.match(/\{[\s\S]*?\}/g) || [];
    
    for (const objStr of objectMatches) {
      try {
        // Extract basic properties we need
        const id = objStr.match(/id:\s*(\d+)/)?.[1];
        const slug = objStr.match(/slug:\s*['"`]([^'"`]+)['"`]/)?.[1];
        const title = objStr.match(/title:\s*['"`]([^'"`]+)['"`]/)?.[1];
        const date = objStr.match(/date:\s*['"`]([^'"`]+)['"`]/)?.[1];
        const featured = objStr.includes('featured: true');
        
        if (id && slug && title) {
          objects.push({ id: parseInt(id), slug, title, date, featured });
        }
      } catch (e) {
        // Skip malformed objects
      }
    }
    
    return objects;
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
}

// Extract data from page files
const articles = extractArrayFromFile('src/pages/ArticlesPage.tsx', 'articles');
const events = extractArrayFromFile('src/pages/EventsPage.tsx', 'events');  
const jobPositions = extractArrayFromFile('src/forms/form3-careers-page.tsx', 'jobPositions');

console.log(`📊 Extracted content data:`);
console.log(`   📝 ${articles.length} articles`);
console.log(`   📅 ${events.length} events`);
console.log(`   💼 ${jobPositions.length} careers`);

// Export for sitemap script
export { articles, events, jobPositions };

// If run directly, show the data
if (require.main === module) {
  console.log('Articles:', articles.map(a => a.slug));
  console.log('Events:', events.map(e => e.slug));
  console.log('Careers:', jobPositions.map(j => j.slug));
}