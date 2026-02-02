// Lumina Engine color theme - matches the dapp's design tokens
export const theme = {
  colors: {
    background: '#0d0d0d',
    surface: '#1a1a1a',
    surfaceHover: '#252525',

    // Golden/amber palette from Lumina
    primary: '#bf8117',
    primaryLight: '#e9c06e',
    primaryDark: '#744000',

    accent: '#f59e0b',
    accentDim: '#b45309',

    // Layer colors for architecture
    components: '#3b82f6',   // blue
    contexts: '#a855f7',     // purple
    hooks: '#22c55e',        // green
    providers: '#ec4899',    // pink
    sdk: '#06b6d4',          // cyan
    api: '#f59e0b',          // amber

    text: {
      primary: '#e5e5e5',
      secondary: '#a0a0a0',
      muted: '#666',
    },

    success: '#22c55e',
    warning: '#f59e0b',
    error: '#ef4444',
  },

  fonts: {
    heading: 'Alexandria, system-ui, sans-serif',
    body: 'Roboto, system-ui, sans-serif',
    mono: 'JetBrains Mono, monospace',
  },

  gradients: {
    gold: 'linear-gradient(120deg, #e7c04b 0%, #a96e26 100%)',
    surface: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)',
    radial: 'radial-gradient(ellipse at center, rgba(233, 192, 110, 0.15) 0%, transparent 70%)',
  },
};

export const architecture = {
  layers: [
    {
      id: 'components',
      name: 'Components',
      color: theme.colors.components,
      items: ['header.tsx', 'trading-form.tsx', 'orderbook.tsx', 'token-selector-modal.tsx'],
      description: 'React UI Components',
    },
    {
      id: 'contexts',
      name: 'Contexts',
      color: theme.colors.contexts,
      items: ['wallet-context', 'trading-pair-context', 'quote-selection-context'],
      description: 'UI State Management',
    },
    {
      id: 'hooks',
      name: 'Hooks',
      color: theme.colors.hooks,
      items: ['useSwapExecution', 'useBalances', 'useOrderHistory', 'useFaucetRegistry'],
      description: 'React Query + Business Logic',
    },
    {
      id: 'providers',
      name: 'Providers',
      color: theme.colors.providers,
      items: ['MidenProvider', 'WalletProvider', 'QueryProvider'],
      description: 'App-Level Context',
    },
    {
      id: 'sdk',
      name: 'lib/miden',
      color: theme.colors.sdk,
      items: ['client.ts', 'accounts.ts', 'swap.ts', 'pswap.ts', 'notes.ts'],
      description: 'Miden SDK Abstraction',
    },
    {
      id: 'api',
      name: 'API Routes',
      color: theme.colors.api,
      items: ['/orders', '/faucets', '/orderbook', '/post-office'],
      description: 'Turso Database',
    },
  ],

  features: [
    { name: 'Private Transfers', icon: '🔐', description: 'Send tokens privately via encrypted notes' },
    { name: 'Atomic Swaps', icon: '🔄', description: 'Trustless token exchanges with SWAP notes' },
    { name: 'Partial Fills', icon: '📊', description: 'PSWAP notes for orderbook-style trading' },
    { name: 'Payment Requests', icon: '💳', description: 'RFQ system for receiving payments' },
    { name: 'ZK Settlement', icon: '✨', description: 'Zero-knowledge proofs for privacy' },
  ],

  flow: [
    { step: 1, label: 'Create Intent', icon: '📝', color: theme.colors.components },
    { step: 2, label: 'Build Note', icon: '🔧', color: theme.colors.hooks },
    { step: 3, label: 'Generate Proof', icon: '🔐', color: theme.colors.sdk },
    { step: 4, label: 'Submit TX', icon: '📤', color: theme.colors.api },
    { step: 5, label: 'Private Settlement', icon: '✅', color: theme.colors.success },
  ],
};
