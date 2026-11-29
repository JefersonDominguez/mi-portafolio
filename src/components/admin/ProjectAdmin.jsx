'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase } from '@/lib/supabase';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070b]';

const fieldClass =
  'w-full rounded-lg border border-white/10 bg-[#18181f] px-4 py-3 text-sm text-white transition-colors placeholder:text-zinc-500 focus:border-[#8b5cf6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50';

const IMAGE_TYPES = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_IMAGE_WIDTH = 1280;

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

async function prepareImage(file) {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = bitmap.width > MAX_IMAGE_WIDTH ? MAX_IMAGE_WIDTH / bitmap.width : 1;
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');

    if (!context) {
      bitmap.close();
      return { file, webp: false };
    }

    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await canvasToBlob(canvas, 'image/webp', 0.85);
    if (!blob || blob.type !== 'image/webp' || blob.size === 0) {
      return { file, webp: false };
    }

    return {
      file: new File([blob], 'upload.webp', { type: 'image/webp' }),
      webp: true,
    };
  } catch {
    return { file, webp: false };
  }
}

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleString('es-PE', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

function storageObjectName(imageUrl) {
  const marker = '/project-images/';
  const index = imageUrl?.indexOf(marker) ?? -1;
  if (index === -1) return null;
  const name = imageUrl.slice(index + marker.length).split('?')[0];
  return name ? decodeURIComponent(name) : null;
}

export default function ProjectAdmin() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [technologies, setTechnologies] = useState('');
  const [codeUrl, setCodeUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [savings, setSavings] = useState(null);
  const [preparing, setPreparing] = useState(false);
  const imageRequest = useRef(0);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const loadProjects = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('projects')
      .select('id, title, image_url, created_at')
      .order('created_at', { ascending: false });

    if (error) {
      setStatus({ type: 'error', text: `No se pudo cargar los proyectos. ${error.message}` });
      setProjects([]);
    } else {
      setProjects(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  useEffect(() => {
    if (!file) {
      setPreview('');
      return undefined;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleImageChange = async (event) => {
    const selected = event.target.files?.[0] ?? null;
    const request = imageRequest.current + 1;
    imageRequest.current = request;
    setSavings(null);
    setFile(null);

    if (!selected) return;

    if (!IMAGE_TYPES[selected.type]) {
      setStatus({ type: 'error', text: 'La imagen tiene que ser JPG, PNG o WebP.' });
      return;
    }

    if (selected.size > MAX_IMAGE_BYTES) {
      setStatus({ type: 'error', text: 'La imagen no puede pesar más de 5 MB.' });
      return;
    }

    setStatus({ type: '', text: '' });
    setPreparing(true);

    const prepared = await prepareImage(selected);
    if (imageRequest.current !== request) return;

    setFile(prepared.file);
    if (prepared.webp) setSavings({ from: selected.size, to: prepared.file.size });
    setPreparing(false);
  };

  const handleCreate = async (event) => {
    event.preventDefault();
    setStatus({ type: '', text: '' });

    if (!supabase) {
      setStatus({ type: 'error', text: 'Supabase no está configurado en el servidor.' });
      return;
    }

    const extension = IMAGE_TYPES[file?.type];
    if (!file || !extension) {
      setStatus({ type: 'error', text: 'La imagen tiene que ser JPG, PNG o WebP.' });
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setStatus({ type: 'error', text: 'La imagen no puede pesar más de 5 MB.' });
      return;
    }

    const tags = technologies
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);

    const fileName = `project-${Date.now()}.${extension}`;
    setUploading(true);

    const { error: uploadError } = await supabase.storage
      .from('project-images')
      .upload(fileName, file, { contentType: file.type, upsert: false });

    if (uploadError) {
      setStatus({ type: 'error', text: 'No se pudo subir la imagen.' });
      setUploading(false);
      return;
    }

    const { data: publicData } = supabase.storage.from('project-images').getPublicUrl(fileName);
    const { error: insertError } = await supabase.from('projects').insert({
      title: title.trim(),
      description: description.trim(),
      technologies: tags,
      image_url: publicData.publicUrl,
      code_url: codeUrl.trim() || null,
      demo_url: demoUrl.trim() || null,
    });

    if (insertError) {
      await supabase.storage.from('project-images').remove([fileName]);
      setStatus({ type: 'error', text: 'La imagen se subió, pero no se pudo guardar el proyecto.' });
      setUploading(false);
      return;
    }

    setTitle('');
    setDescription('');
    setTechnologies('');
    setCodeUrl('');
    setDemoUrl('');
    setFile(null);
    setSavings(null);
    event.target.reset();
    setStatus({ type: 'success', text: 'Proyecto publicado. Ya aparece primero en el portafolio.' });
    setUploading(false);
    await loadProjects();
  };

  const handleDelete = async (project) => {
    if (!supabase) return;

    const confirmed = window.confirm('¿Eliminar este proyecto? También se borrará su imagen.');
    if (!confirmed) return;

    const objectName = storageObjectName(project.image_url);
    if (!objectName) {
      setStatus({ type: 'error', text: 'No se pudo identificar la imagen de este proyecto.' });
      return;
    }

    setDeletingId(project.id);
    setStatus({ type: '', text: '' });

    const { error: storageError } = await supabase.storage.from('project-images').remove([objectName]);
    if (storageError) {
      setStatus({ type: 'error', text: 'No se pudo borrar la imagen del almacenamiento.' });
      setDeletingId(null);
      return;
    }

    const { error: deleteError } = await supabase.from('projects').delete().eq('id', project.id);
    if (deleteError) {
      setStatus({ type: 'error', text: 'La imagen se borró, pero el registro sigue en la lista.' });
      setDeletingId(null);
      return;
    }

    setStatus({ type: 'success', text: 'Proyecto eliminado.' });
    setDeletingId(null);
    await loadProjects();
  };

  return (
    <div>
      <form onSubmit={handleCreate} className="mt-10 rounded-2xl border border-white/10 bg-[#111118] p-6 md:p-8">
        <label htmlFor="project-image" className="block text-sm font-medium text-[#e4e4e7]">
          Imagen
        </label>
        <input
          id="project-image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleImageChange}
          className="mt-3 block w-full text-sm text-[#a1a1aa] file:mr-4 file:rounded-lg file:border-0 file:bg-[#8b5cf6] file:px-4 file:py-2.5 file:text-sm file:font-medium file:text-white hover:file:bg-[#7c3aed]"
        />
        {savings ? (
          <p className="mt-2 text-xs text-[#a1a1aa]">
            {formatBytes(savings.from)} → {formatBytes(savings.to)}
          </p>
        ) : null}
        {preview ? (
          <img src={preview} alt="Vista previa" className="mt-4 h-44 w-full rounded-xl object-cover" />
        ) : null}

        <label htmlFor="project-title" className="mt-6 block text-sm font-medium text-[#e4e4e7]">
          Título
        </label>
        <input
          id="project-title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          className={`${fieldClass} mt-2`}
        />

        <label htmlFor="project-description" className="mt-6 block text-sm font-medium text-[#e4e4e7]">
          Descripción
        </label>
        <textarea
          id="project-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          required
          rows={4}
          className={`${fieldClass} mt-2 resize-y`}
        />

        <label htmlFor="project-technologies" className="mt-6 block text-sm font-medium text-[#e4e4e7]">
          Tecnologías
        </label>
        <input
          id="project-technologies"
          value={technologies}
          onChange={(event) => setTechnologies(event.target.value)}
          placeholder="React, Tailwind CSS, Supabase"
          className={`${fieldClass} mt-2`}
        />

        <label htmlFor="project-code" className="mt-6 block text-sm font-medium text-[#e4e4e7]">
          Enlace de código
        </label>
        <input
          id="project-code"
          type="url"
          value={codeUrl}
          onChange={(event) => setCodeUrl(event.target.value)}
          placeholder="https://github.com/..."
          className={`${fieldClass} mt-2`}
        />

        <label htmlFor="project-demo" className="mt-6 block text-sm font-medium text-[#e4e4e7]">
          Enlace de demo
        </label>
        <input
          id="project-demo"
          type="url"
          value={demoUrl}
          onChange={(event) => setDemoUrl(event.target.value)}
          placeholder="https://"
          className={`${fieldClass} mt-2`}
        />

        <button
          type="submit"
          disabled={uploading || preparing}
          className={`mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-[#8b5cf6] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#7c3aed] disabled:opacity-50 ${focusRing}`}
        >
          {uploading ? 'Publicando...' : preparing ? 'Preparando imagen...' : 'Publicar proyecto'}
        </button>
        {status.text ? (
          <p className={`mt-4 text-sm ${status.type === 'error' ? 'text-red-300' : 'text-emerald-300'}`}>
            {status.text}
          </p>
        ) : null}
      </form>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Proyectos publicados</h2>
        <div className="mt-3 h-1 w-10 rounded-full bg-[#8b5cf6]" />

        {loading ? <p className="mt-6 text-sm text-[#a1a1aa]">Cargando proyectos...</p> : null}

        {!loading && projects.length === 0 && status.type !== 'error' ? (
          <p className="mt-6 text-sm text-[#a1a1aa]">Todavía no hay proyectos subidos.</p>
        ) : null}

        <ul className="mt-6 space-y-3">
          {projects.map((project) => (
            <li
              key={project.id}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#111118] p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4">
                {project.image_url ? (
                  <img
                    src={project.image_url}
                    alt=""
                    className="h-16 w-24 shrink-0 rounded-lg object-cover"
                  />
                ) : null}
                <div>
                  <p className="text-sm font-medium text-white">{project.title}</p>
                  <p className="mt-1 text-xs text-[#a1a1aa]">{formatDate(project.created_at)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(project)}
                disabled={deletingId === project.id}
                className={`inline-flex min-h-11 items-center rounded-lg border border-red-500/30 px-4 text-sm text-red-300 transition-colors hover:bg-red-500/10 disabled:opacity-50 ${focusRing}`}
              >
                {deletingId === project.id ? 'Eliminando...' : 'Eliminar'}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
