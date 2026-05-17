import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ErrorBoundary from '@/components/ErrorBoundary';
import { useLenis } from '@/hooks/useLenis';
import Home from '@/pages/Home';
import NotFound from '@/pages/NotFound';

// Lazy load Result page
const Result = lazy(() => import('@/pages/Result'));

function AppContent() {
  useLenis();

  return (
    <Router>
      <Suspense
        fallback={
          <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 rounded-full border-2 border-teal-400 border-t-transparent animate-spin" />
              <p className="text-gray-600 text-sm">Memuat...</p>
            </div>
          </div>
        }
      >
        <Routes>
          <Route path="/"       element={<Home />} />
          <Route path="/result" element={<Result />} />
          <Route path="*"       element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
