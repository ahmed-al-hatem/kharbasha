"use client";
import { useEffect, useState } from "react";
import { Skeleton } from "../packages/ui/src/components/skeleton";
import { Spinner } from "../packages/ui/src/components/spinner";
import { Button } from "../packages/ui/src/components/button";

export default function SkeletonExample() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!loading) return;
    const t = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(t);
  }, [loading]);
  return (
    <div className="grid gap-4">
      <section aria-label="Author card" aria-busy={loading} className="flex items-center gap-4">
        {loading ? (
          <>
            <Skeleton shape="circle" />
            <div className="grid flex-1 gap-2">
              <Skeleton className="w-1/2" />
              <Skeleton className="w-3/4" />
            </div>
            <Spinner size="sm" label="Loading author" />
          </>
        ) : (
          <p>Ahmad · keeps a squared notebook for every project.</p>
        )}
      </section>
      <Skeleton shape="block" />
      <Button variant="ghost" size="sm" className="justify-self-start" onClick={() => setLoading(true)}>
        Reload
      </Button>
    </div>
  );
}
