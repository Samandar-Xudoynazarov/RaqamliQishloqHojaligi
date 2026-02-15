// Demo-safe client stub.
// Original project used '@metagptx/web-sdk' but for a Netlify demo we keep a tiny compatible surface.

export const client = {
  auth: {
    // In demo mode, there's no SSO/OIDC. Keep as a no-op.
    login: () => {
      // eslint-disable-next-line no-console
      console.log('[DEMO] auth.login() called - no backend, skipping.');
    },
  },
} as const;
