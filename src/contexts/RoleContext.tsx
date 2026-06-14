import React, { useState, createContext, useContext } from 'react';
import { Role } from '../utils/types';
interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
}
const RoleContext = createContext<RoleContextType | undefined>(undefined);
export function RoleProvider({ children }: {children: ReactNode;}) {
  const [role, setRole] = useState<Role>('Investor');
  return (
    <RoleContext.Provider
      value={{
        role,
        setRole
      }}>
      
      {children}
    </RoleContext.Provider>);

}
export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}