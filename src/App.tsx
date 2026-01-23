/**
 * App - Root application component.
 * Composes the Logic Reel and Graph View with HUD overlays.
 */

import { useNavigationStore, useUIStore } from '@/store';
import { useKeyboardNavigation, useWheelNavigation, useInitialLoad } from '@/hooks';
import { 
  LogicReel, 
  GraphView,
  NavigationChevrons, 
  VerticalNavHints,
  BreadcrumbTrail,
  ToastContainer,
  KeyboardShortcutsHelp,
  ViewToggle,
  LoadingScreen 
} from '@/components';

export const App = () => {
  // Initialize navigation
  useInitialLoad();
  
  // Enable keyboard navigation
  useKeyboardNavigation();
  
  // Enable scroll wheel navigation
  useWheelNavigation();

  const context = useNavigationStore(s => s.context);
  const isLoading = useNavigationStore(s => s.isLoading);
  const activeView = useUIStore(s => s.activeView);

  // Show loading screen on initial load
  if (!context && isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="h-screen w-screen bg-neutral-950 overflow-hidden select-none">
      {/* Main View */}
      {activeView === 'reel' ? <LogicReel /> : <GraphView />}

      {/* HUD Layer - Reel specific */}
      {activeView === 'reel' && (
        <>
          <NavigationChevrons />
          <VerticalNavHints />
        </>
      )}

      {/* HUD Layer - Always visible */}
      <ViewToggle />
      <BreadcrumbTrail />
      <ToastContainer />
      <KeyboardShortcutsHelp />
    </div>
  );
};

export default App;
