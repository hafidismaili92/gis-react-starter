export const queryKeys = {
  auth: {
    me: ['auth', 'me'] as const,
  },
  users: {
    all: ['users'] as const,
    detail: (id: string) => ['users', id] as const,
  },
  layers: {
    all: ['layers'] as const,
    capabilities: ['layers', 'capabilities'] as const,
  },
} as const;
