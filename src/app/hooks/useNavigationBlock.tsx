import { useBlocker } from "react-router-dom";

export function useNavigationBlock(when: boolean) {
  const blocker = useBlocker(when); 
  return blocker;
}