
/* Application form rules, shared by browser and server. */
(function (root) {
  'use strict';

  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function isSafeUrl(text) {
    if (typeof text !== 'string' || !text.trim()) {
      return false;
    }

    try {
      const url = new URL(text.trim());

      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function validateApplication(input = {}) {
    const errors = {};

    const clean = {
      name: typeof input.name === 'string' ? input.name.trim() : '',
      email: typeof input.email === 'string' ? input.email.trim() : '',
      portfolio_url: typeof input.portfolio_url === 'string'
        ? input.portfolio_url.trim()
        : '',
      message: typeof input.message === 'string' ? input.message.trim() : ''
    };

    // Name validation
    if (clean.name.length < 2 || clean.name.length > 80) {
      errors.name = 'Name must be between 2 and 80 characters.';
    }

    // Email validation
    if (
      clean.email.length > 254 ||
      !EMAIL.test(clean.email)
    ) {
      errors.email = 'Please enter a valid email address.';
    }

    // Portfolio URL validation (optional)
    if (clean.portfolio_url && !isSafeUrl(clean.portfolio_url)) {
      errors.portfolio_url = 'Please enter a valid HTTP or HTTPS URL.';
    }

    // Message validation (optional)
    if (clean.message.length > 1000) {
      errors.message = 'Message must not exceed 1000 characters.';
    }

    return {
      ok: Object.keys(errors).length === 0,
      errors,
      clean
    };
  }

  const api = { isSafeUrl, validateApplication, EMAIL };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.ApplyRules = api;
  }
})(this);
