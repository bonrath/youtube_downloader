import fs from 'fs';
import path from 'path';

export function setupCookies() {
  const cookiesPath = path.join(process.cwd(), 'cookies.txt');
  
  if (process.env.YOUTUBE_COOKIES) {
    try {
      // Write the Netscape cookies format text from env variables
      fs.writeFileSync(cookiesPath, process.env.YOUTUBE_COOKIES.trim());
      console.log('[Cookies Setup] Successfully created cookies.txt from environment variable.');
    } catch (err) {
      console.error('[Cookies Setup] Failed to write cookies.txt from env variable:', err);
    }
  }
}
