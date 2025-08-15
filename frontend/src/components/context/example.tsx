import type { ContextStore } from '~/stores/context-store';
import { createContext } from 'react';

export const ExampleContext = createContext<ContextStore | null>(null);
