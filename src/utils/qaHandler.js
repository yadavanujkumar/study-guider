import { queryLocalAnswer, cacheAnswer } from '../lib/db';

export async function handleUserQuery(query) {
  return new Promise((resolve) => {
    queryLocalAnswer(query, async (local) => {
      if (local) {
        resolve({ answer: local, source: 'local' });
      } else {
        // placeholder online fetch: stubbed response
        const answer = `This is a stub answer for "${query}". Replace with real online fetch.`;
        cacheAnswer(query, answer, 'online');
        resolve({ answer, source: 'online' });
      }
    }, () => {
      // on error, fallback
      const answer = `Failed to query local cache. Stub answer for "${query}".`;
      cacheAnswer(query, answer, 'online');
      resolve({ answer, source: 'online' });
    });
  });
}