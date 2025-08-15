import { useRef } from 'react';
import { ContextStore } from '~/stores/context-store';
import { ExampleContext } from '../context/example';

export const ExampleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const cartStore = new ContextStore();
  const storeRef = useRef<ContextStore>(cartStore);
  return <ExampleContext.Provider value={storeRef.current}>{children}</ExampleContext.Provider>;
};
