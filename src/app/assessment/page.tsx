'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AssessmentPage() {
  const router = useRouter();
  
  useEffect(() => {
    router.replace('/bmi-calculator');
  }, [router]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="text-center space-y-2">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-accent border-t-transparent mx-auto"></div>
        <p className="text-xs text-muted">Loading Assessment Page...</p>
      </div>
    </div>
  );
}
