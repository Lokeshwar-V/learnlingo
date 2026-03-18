// DataQuest open-web topic suggestions for each learning track.
(() => {
  const TRACKS = ['sql', 'pandas', 'python'];
  const CACHE_KEY = 'dq_open_topics_v2';
  const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

  const FALLBACK_TOPICS = {
    sql: ['SELECT', 'JOIN', 'GROUP BY'],
    pandas: ['DataFrame', 'merge', 'groupby'],
    python: ['variables', 'loops', 'functions'],
  };

  const SEARCH_QUERY = {
    sql: 'SQL database tutorial query language',
    pandas: 'Pandas Python data analysis DataFrame',
    python: 'Python programming basics',
  };

  const GFG_FEED_URLS = {
    sql: [
      'https://www.geeksforgeeks.org/tag/sql/feed/',
      'https://www.geeksforgeeks.org/tag/dbms/feed/',
    ],
    pandas: [
      'https://www.geeksforgeeks.org/tag/pandas/feed/',
      'https://www.geeksforgeeks.org/tag/python-pandas/feed/',
    ],
    python: [
      'https://www.geeksforgeeks.org/tag/python/feed/',
      'https://www.geeksforgeeks.org/tag/python3/feed/',
    ],
  };

  function cleanTopicTitle(raw) {
    return String(raw || '')
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function uniqueTopN(items, n) {
    const seen = new Set();
    const out = [];

    for (const item of items) {
      const key = item.toLowerCase();
      if (seen.has(key) || !item) {
        continue;
      }
      seen.add(key);
      out.push(item);
      if (out.length >= n) {
        break;
      }
    }

    return out;
  }

  function readCachedTopics() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') {
        return null;
      }

      if (typeof parsed.savedAt !== 'number' || !parsed.data) {
        return null;
      }

      if (Date.now() - parsed.savedAt > CACHE_TTL_MS) {
        return null;
      }

      return parsed.data;
    } catch {
      return null;
    }
  }

  function writeCachedTopics(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), data }));
    } catch {
      // Ignore storage write failures (private mode / quota).
    }
  }

  async function fetchTrackTopics(track) {
    const query = SEARCH_QUERY[track];
    const endpoint = `https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=7&srsearch=${encodeURIComponent(query)}`;
    const response = await fetch(endpoint, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error(`Topic fetch failed for ${track}: HTTP ${response.status}`);
    }

    const payload = await response.json();
    const titles = (payload?.query?.search || []).map(entry => cleanTopicTitle(entry.title));
    return uniqueTopN(titles, 3);
  }

  function extractGfgItemTitles(xmlText) {
    const xml = new DOMParser().parseFromString(xmlText, 'text/xml');
    const titles = Array.from(xml.querySelectorAll('item > title'))
      .map(node => cleanTopicTitle(node.textContent || ''))
      .filter(Boolean)
      .filter(title => !title.toLowerCase().startsWith('geeksforgeeks'));
    return uniqueTopN(titles, 4);
  }

  async function fetchTrackTopicsFromGfg(track) {
    const urls = GFG_FEED_URLS[track] || [];
    const allTitles = [];

    await Promise.all(
      urls.map(async url => {
        try {
          const response = await fetch(url, { cache: 'no-store' });
          if (!response.ok) {
            return;
          }
          const xmlText = await response.text();
          allTitles.push(...extractGfgItemTitles(xmlText));
        } catch {
          // Some browsers may block cross-origin RSS requests if CORS is restricted.
        }
      }),
    );

    return uniqueTopN(allTitles, 3);
  }

  async function fetchCombinedTrackTopics(track) {
    const [wikiTopics, gfgTopics] = await Promise.allSettled([
      fetchTrackTopics(track),
      fetchTrackTopicsFromGfg(track),
    ]);

    const merged = [];
    if (gfgTopics.status === 'fulfilled') {
      merged.push(...gfgTopics.value);
    }
    if (wikiTopics.status === 'fulfilled') {
      merged.push(...wikiTopics.value);
    }

    return uniqueTopN(merged, 3);
  }

  function topicLine(topics, fallback) {
    const values = Array.isArray(topics) && topics.length > 0 ? topics : fallback;
    return `Topics: ${values.join(', ')}`;
  }

  function applyTopics(topicsByTrack) {
    TRACKS.forEach(track => {
      const el = document.getElementById(`${track}-topic-meta`);
      if (!el) {
        return;
      }
      el.textContent = topicLine(topicsByTrack?.[track], FALLBACK_TOPICS[track]);
    });

    window.AppTopics = {
      ...(window.AppTopics || {}),
      ...topicsByTrack,
    };
  }

  async function loadOpenTopics(forceRefresh = false) {
    const cached = !forceRefresh ? readCachedTopics() : null;
    if (cached) {
      applyTopics(cached);
    }

    try {
      const results = {};
      await Promise.all(
        TRACKS.map(async track => {
          results[track] = await fetchCombinedTrackTopics(track);
        }),
      );

      applyTopics(results);
      writeCachedTopics(results);
    } catch (error) {
      if (!cached) {
        applyTopics({});
      }
      console.warn('Could not refresh open-web topics:', error);
    }
  }

  window.AppTopics = window.AppTopics || {};
  window.loadOpenTopics = loadOpenTopics;
})();
