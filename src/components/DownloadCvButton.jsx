'use client';

import { useEffect, useState } from 'react';
import { FiDownload } from 'react-icons/fi';
import { supabase } from '@/lib/supabase';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]';

export default function DownloadCvButton() {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    let active = true;

    if (!supabase) return undefined;

    supabase
      .from('cv_history')
      .select('file_url')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active || error) return;
        setUrl(data?.file_url || null);
      });

    return () => {
      active = false;
    };
  }, []);

  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-7 py-3 text-sm font-medium text-[#f4f4f5] transition-colors hover:border-white/30 hover:bg-white/5 md:text-base ${focusRing}`}
    >
      <FiDownload className="h-4 w-4" />
      Descargar CV
    </a>
  );
}
