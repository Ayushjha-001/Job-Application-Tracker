'use client';

import { createContext, useContext } from 'react';
import type { NavUserSnapshot } from '@/lib/auth/nav-user';


const NavUserContext = createContext<NavUserSnapshot | null>(null);

export function NavUserProvider({
  user,
  children,
}: {
  user: NavUserSnapshot | null;
  children: React.ReactNode;
}) {
  return (
    <NavUserContext.Provider value={user}>{children}</NavUserContext.Provider>
  );
}


export function useInitialNavUser(): NavUserSnapshot | null {
  return useContext(NavUserContext);
}
