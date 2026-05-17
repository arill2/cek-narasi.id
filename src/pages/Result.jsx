import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar        from '@/components/layout/Navbar';
import ResultHeader  from '@/components/result/ResultHeader';
import ResultLayout  from '@/components/result/ResultLayout';
import ResultSidebar from '@/components/result/ResultSidebar';
import useStore      from '@/store/useStore';
import { useGroq }   from '@/hooks/useGroq';
import { usePageTransition } from '@/hooks/usePageTransition';

export default function Result() {
  const navigate = useNavigate();
  const pageRef  = usePageTransition();
  const { claim, result, loading, setResult, setLoading, addToHistory } = useStore();
  const { checkFact, cancel } = useGroq();

  // If no claim, redirect home
  useEffect(() => {
    if (!claim) {
      navigate('/', { replace: true });
    }
  }, [claim, navigate]);

  // Fetch if we have a claim but no result yet
  useEffect(() => {
    if (!claim || result) return;

    let mounted = true;
    setLoading(true);

    checkFact(claim).then((data) => {
      if (mounted && data) {
        setResult(data);
        addToHistory({
          id:        Date.now(),
          claim:     claim,
          status:    data.status,
          confidence: data.confidence,
          checkedAt: new Date().toISOString(),
        });
      }
      if (mounted) setLoading(false);
    });

    return () => {
      mounted = false;
      cancel();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [claim, result]);

  return (
    <div
      ref={pageRef}
      className="page-wrapper flex flex-col bg-gray-900 md:h-screen md:overflow-hidden"
      style={{ minHeight: '100dvh' }}
    >
      <Navbar />

      {/* Header — pinned below navbar */}
      <div className="mt-[60px] flex-shrink-0">
        <ResultHeader />
      </div>

      {/* Main content: graph + sidebar */}
      <ResultLayout
        result={result}
        loading={loading}
        sidebar={<ResultSidebar result={result} loading={loading} />}
      />
    </div>
  );
}
