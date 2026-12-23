
/* fetchJson with retry, for the browser (window.Net) and Node tests. */
(function (root) {
  'use strict';

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  async function fetchJson(url, options = {}) {
    const {
      retries = 2,
      delayMs = 400,
      fetchImpl = fetch,
      init = {}
    } = options;

    let lastError;

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await fetchImpl(url, init);

        let body = null;

        try {
          body = await response.json();
        } catch {
          body = null;
        }

        // Retry only for server errors (5xx).
        if (response.status >= 500 && attempt < retries) {
          await sleep(delayMs * (2 ** attempt));
          continue;
        }

        return {
          status: response.status,
          body
        };

      } catch (error) {
        lastError = error;

        // Retry network errors.
        if (attempt < retries) {
          await sleep(delayMs * (2 ** attempt));
          continue;
        }
      }
    }

    throw lastError || new Error('Request failed');
  }

  const api = { fetchJson, sleep };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.Net = api;
  }
})(this);
