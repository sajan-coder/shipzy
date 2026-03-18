import axios from 'axios';

const FIRECRAWL_API_KEY = process.env.FIRECRAWL_API_KEY;

export const firecrawlSearch = async (query: string) => {
  try {
    const response = await axios.post('https://api.firecrawl.dev/v1/search', {
      query,
      limit: 5,
      lang: 'en'
    }, {
      headers: {
        'Authorization': `Bearer ${FIRECRAWL_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });

    return response.data;
  } catch (error) {
    console.error('Firecrawl search error:', error);
    return null;
  }
};
