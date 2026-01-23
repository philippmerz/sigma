/**
 * App - Root application component.
 * Composes the Logic Reel with HUD overlays.
 */

import { useNavigationStore } from '@/store';
import { useKeyboardNavigation, useInitialLoad } from '@/hooks';
import { 
  LogicReel, 
  NavigationChevrons, 
  VerticalNavHints,
  BreadcrumbTrail,
  ToastContainer,
  KeyboardShortcutsHelp,
  LoadingScreen 
} from '@/components';

export const App = () => {
  // Initialize navigation
  useInitialLoad();
  
  // Enable keyboard navigation
  useKeyboardNavigation();

  const context = useNavigationStore(s => s.context);
  const isLoading = useNavigationStore(s => s.isLoading);

  // Show loading screen on initial load
  if (!context && isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="h-screen w-screen bg-neutral-950 overflow-hidden select-none">
      {/* Main Reel */}
      <LogicReel />

      {/* HUD Layer */}
      <NavigationChevrons />
      <VerticalNavHints />
      <BreadcrumbTrail />
      <ToastContainer />
      <KeyboardShortcutsHelp />
    </div>
  );
};

export default App;
