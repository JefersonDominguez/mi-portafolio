'use client';

import { useState } from 'react';
import { FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

const fieldClass =
  'w-full rounded-lg border border-white/10 bg-[#18181f] px-4 py-3 text-sm text-white transition-colors placeholder:text-zinc-500 focus:border-[#8b5cf6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c4b5fd] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111118]';

export default function Contact() {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: '',
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage({ type: '', text: '' });

    // credenciales configuradas para el envio de correos electrónicos a través de EmailJS
    const SERVICE_ID = 'service_tpfcts6';
    const TEMPLATE_ID = 'template_ep2rq5e';
    const PUBLIC_KEY = 'zsuKekdRQQWUWM_BN';

    const templateParams = {
      nombre: formData.nombre,
      email: formData.email,
      mensaje: formData.mensaje,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        setStatusMessage({
          type: 'success',
          text: 'Mensaje enviado. Gracias.',
        });
        setFormData({ nombre: '', email: '', mensaje: '' });
      })
      .catch((error) => {
        console.error('Error al enviar EmailJS:', error);
        setStatusMessage({
          type: 'error',
          text: 'No se pudo enviar. Inténtalo más tarde o escríbeme por teléfono.',
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <section id="contacto" className="scroll-mt-24 scroll-mb-28 w-full bg-[#07070b] px-5 py-16 text-white md:scroll-mb-0 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="04 — Hablemos"
            title="Contacto"
            description="Cuéntame sobre tu proyecto. Respondo por correo o por teléfono."
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <FiMapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8b5cf6]" />
                <div>
                  <h3 className="text-sm font-semibold text-white">Dirección</h3>
                  <p className="mt-1 text-sm text-[#a1a1aa]">Lima Carabayllo, Perú</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FiMail className="mt-0.5 h-5 w-5 shrink-0 text-[#8b5cf6]" />
                <div>
                  <h3 className="text-sm font-semibold text-white">Email</h3>
                  <a
                    href="mailto:jeffersondominguez082@gmail.com"
                    className={`mt-1 block text-sm text-[#a1a1aa] transition-colors hover:text-[#c4b5fd] ${focusRing}`}
                  >
                    jeffersondominguez082@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FiPhone className="mt-0.5 h-5 w-5 shrink-0 text-[#8b5cf6]" />
                <div>
                  <h3 className="text-sm font-semibold text-white">Teléfono</h3>
                  <a
                    href="tel:+51944755979"
                    className={`mt-1 block text-sm text-[#a1a1aa] transition-colors hover:text-[#c4b5fd] ${focusRing}`}
                  >
                    +51 944 755 979
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="rounded-2xl border border-white/10 bg-[#111118] p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="nombre" className="block text-sm font-medium text-[#e4e4e7]">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    placeholder="Tu nombre"
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-[#e4e4e7]">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="tu@correo.com"
                    className={fieldClass}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="mensaje" className="block text-sm font-medium text-[#e4e4e7]">
                    Mensaje
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={5}
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    placeholder="Cuéntame sobre el proyecto"
                    className={`${fieldClass} resize-none`}
                  />
                </div>
                {statusMessage.text ? (
                  <div
                    className={`rounded-lg border p-4 text-center text-sm ${
                      statusMessage.type === 'success'
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-red-500/40 bg-red-500/10 text-red-300'
                    }`}
                  >
                    {statusMessage.text}
                  </div>
                ) : null}
                <button
                  type="submit"
                  disabled={loading}
                  className={`inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-[#8b5cf6] px-8 py-3 text-sm font-medium text-white shadow-lg shadow-violet-500/10 transition-all duration-200 hover:bg-[#7c3aed] active:scale-95 disabled:opacity-50 md:min-h-11 md:w-auto ${focusRing}`}
                >
                  {loading ? 'Enviando...' : 'Enviar'}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
