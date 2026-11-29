'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import ProjectAdmin from '@/components/admin/ProjectAdmin';

const SESSION_KEY = 'cv-admin-session';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]';

const fieldClass =
  'w-full rounded-lg border border-white/10 bg-[#18181f] px-4 py-3 text-sm text-white transition-colors placeholder:text-zinc-500 focus:border-[#8b5cf6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50';

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleString('es-PE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function AdminCvPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [section, setSection] = useState('cv');

  const loadHistory = useCallback(async () => {
    if (!supabase) return;
    setLoadingHistory(true);
    const { data, error } = await supabase
      .from('cv_history')
      .select('id, file_name, file_url, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      setStatus({ type: 'error', text: `No se pudo cargar el historial. ${error.message}` });
      setHistory([]);
    } else {
      setHistory(data ?? []);
    }
    setLoadingHistory(false);
  }, []);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === '1') {
      setAuthed(true);
    }
  }, []);

  useEffect(() => {
    if (authed) loadHistory();
  }, [authed, loadHistory]);

  const handleAuth = async (event) => {
    event.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    try {
      const response = await fetch('/api/admin-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        setAuthError('Contraseña incorrecta.');
        return;
      }

      sessionStorage.setItem(SESSION_KEY, '1');
      setPassword('');
      setAuthed(true);
    } catch {
      setAuthError('No se pudo validar la contraseña.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    setStatus({ type: '', text: '' });

    if (!supabase) {
      setStatus({ type: 'error', text: 'Supabase no está configurado en el servidor.' });
      return;
    }

    if (!file) {
      setStatus({ type: 'error', text: 'Selecciona un PDF.' });
      return;
    }

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setStatus({ type: 'error', text: 'El archivo tiene que ser un PDF.' });
      return;
    }

    const fileName = `cv-${Date.now()}.pdf`;
    setUploading(true);

    const { error: uploadError } = await supabase.storage
      .from('cv-storage')
      .upload(fileName, file, { contentType: 'application/pdf', upsert: false });

    if (uploadError) {
      setStatus({ type: 'error', text: 'No se pudo subir el PDF al almacenamiento.' });
      setUploading(false);
      return;
    }

    const { data: publicData } = supabase.storage.from('cv-storage').getPublicUrl(fileName);
    const { error: insertError } = await supabase.from('cv_history').insert({
      file_name: fileName,
      file_url: publicData.publicUrl,
    });

    if (insertError) {
      await supabase.storage.from('cv-storage').remove([fileName]);
      setStatus({ type: 'error', text: 'El PDF se subió, pero no se pudo guardar el registro.' });
      setUploading(false);
      return;
    }

    setFile(null);
    event.target.reset();
    setStatus({ type: 'success', text: 'CV actualizado. Ya es la versión activa del portafolio.' });
    setUploading(false);
    await loadHistory();
  };

  const handleDelete = async (item) => {
    if (!supabase) return;
    setDeletingId(item.id);
    setStatus({ type: '', text: '' });

    const { error: storageError } = await supabase.storage.from('cv-storage').remove([item.file_name]);
    if (storageError) {
      setStatus({ type: 'error', text: 'No se pudo borrar el archivo del almacenamiento.' });
      setDeletingId(null);
      return;
    }

    const { error: deleteError } = await supabase.from('cv_history').delete().eq('id', item.id);
    if (deleteError) {
      setStatus({ type: 'error', text: 'El archivo se borró, pero el registro sigue en el historial.' });
      setDeletingId(null);
      return;
    }

    setStatus({ type: 'success', text: 'Versión eliminada.' });
    setDeletingId(null);
    await loadHistory();
  };

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
    setHistory([]);
    setStatus({ type: '', text: '' });
  };

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#07070b] px-6 text-white">
        <form onSubmit={handleAuth} className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#111118] p-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#c4b5fd]">Privado</p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">Administrar CV</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
            Ingresa la contraseña de administrador para continuar.
          </p>
          <label htmlFor="admin-password" className="mt-6 block text-sm font-medium text-[#e4e4e7]">
            Contraseña
          </label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className={`${fieldClass} mt-2`}
          />
          {authError ? <p className="mt-3 text-sm text-red-300">{authError}</p> : null}
          <button
            type="submit"
            disabled={authLoading}
            className={`mt-6 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-[#8b5cf6] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#7c3aed] disabled:opacity-50 ${focusRing}`}
          >
            {authLoading ? 'Comprobando...' : 'Entrar'}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#07070b] px-6 py-16 text-white md:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#c4b5fd]">Privado</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Administrar CV</h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className={`inline-flex min-h-11 items-center rounded-lg border border-white/15 px-4 text-sm text-[#a1a1aa] transition-colors hover:border-white/30 hover:text-white ${focusRing}`}
          >
            Cerrar sesión
          </button>
        </div>

        <div className="mt-8 flex gap-2">
          {[
            { id: 'cv', label: 'CV' },
            { id: 'projects', label: 'Proyectos' },
          ].map((tab) => {
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                className={`inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-medium transition-colors ${focusRing} ${
                  active
                    ? 'bg-[#8b5cf6] text-white'
                    : 'border border-white/15 text-[#a1a1aa] hover:border-white/30 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {section === 'projects' ? <ProjectAdmin /> : null}

        {section === 'cv' ? (
        <>
        <form onSubmit={handleUpload} className="mt-10 rounded-2xl border border-white/10 bg-[#111118] p-6 md:p-8">
          <label htmlFor="cv-file" className="block text-sm font-medium text-[#e4e4e7]">
            Archivo PDF
          </label>
          <input
            id="cv-file"
            type="file"
            accept="application/pdf"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            className="mt-3 block w-full text-sm text-[#a1a1aa] file:mr-4 file:rounded-lg file:border-0 file:bg-[#8b5cf6] file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-white hover:file:bg-[#7c3aed]"
          />
          <button
            type="submit"
            disabled={uploading}
            className={`mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#8b5cf6] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#7c3aed] disabled:opacity-50 ${focusRing}`}
          >
            {uploading ? 'Subiendo...' : 'Subir y actualizar CV'}
          </button>
          {status.text ? (
            <p className={`mt-4 text-sm ${status.type === 'error' ? 'text-red-300' : 'text-emerald-300'}`}>
              {status.text}
            </p>
          ) : null}
        </form>

        <section className="mt-12">
          <h2 className="text-xl font-semibold tracking-tight">Historial de CVs subidos</h2>
          <div className="mt-3 h-1 w-10 rounded-full bg-[#8b5cf6]" />

          {loadingHistory ? <p className="mt-6 text-sm text-[#a1a1aa]">Cargando historial...</p> : null}

          {!loadingHistory && history.length === 0 ? (
            <p className="mt-6 text-sm text-[#a1a1aa]">Todavía no hay CVs subidos.</p>
          ) : null}

          <ul className="mt-6 space-y-3">
            {history.map((item, index) => {
              const active = index === 0;
              return (
                <li
                  key={item.id}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#111118] p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-medium text-white">{item.file_name}</p>
                      {active ? (
                        <span className="rounded-full border border-[#8b5cf6]/40 bg-[#8b5cf6]/15 px-2.5 py-0.5 text-xs font-medium text-[#c4b5fd]">
                          Activo en portafolio
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-xs text-[#a1a1aa]">{formatDate(item.created_at)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={item.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-11 items-center rounded-lg border border-white/15 px-4 text-sm text-[#c4b5fd] transition-colors hover:border-white/30 hover:text-white ${focusRing}`}
                    >
                      Ver PDF
                    </a>
                    {active ? null : (
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        disabled={deletingId === item.id}
                        className={`inline-flex min-h-11 items-center rounded-lg border border-red-500/30 px-4 text-sm text-red-300 transition-colors hover:bg-red-500/10 disabled:opacity-50 ${focusRing}`}
                      >
                        {deletingId === item.id ? 'Eliminando...' : 'Eliminar'}
                      </button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
        </>
        ) : null}
      </div>
    </main>
  );
}
