import { useEffect, useRef, useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Phone, Mail, MessageCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { profile } from '@/lib/data';

const WEB3FORMS_ACCESS_KEY = '906fb223-b53c-4836-93da-c66b56cc0f00';
const EMAILJS_SERVICE_ID = 'service_aia7dug';
const EMAILJS_TEMPLATE_ID = 'template_a4gn2vo';
const EMAILJS_PUBLIC_KEY = 'JBmiZS5FCEZKVhKYX';
const RECAPTCHA_SITE_KEY = '6LfuOkAuAAAAAL4j5qh931x2uVkPDYWvtAe10PTl';

declare global {
  interface Window {
    grecaptcha?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback': () => void;
        }
      ) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const defaultServiceOptions = [
  'SEO & Content',
  'Social Marketing',
  'Website Development',
  'Lead Generation',
  'Performance Marketing',
  'Branding & Strategy',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

interface ContactProps {
  serviceOptions?: string[];
  showLeftInfo?: boolean;
}

export default function Contact({
  serviceOptions = defaultServiceOptions,
  showLeftInfo = true,
}: ContactProps) {
  const options = serviceOptions.length > 0 ? serviceOptions : defaultServiceOptions;

  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState(
    'Something went wrong. Please try again or reach me directly on WhatsApp.'
  );
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaContainerRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<number | null>(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: options[0],
    message: '',
  });

  useEffect(() => {
    if (!options.includes(form.service)) {
      setForm((f) => ({ ...f, service: options[0] }));
    }
  }, [options, form.service]);

  const update = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }));

  useEffect(() => {
    if (status === 'success') return;

    const renderWidget = () => {
      const container = captchaContainerRef.current;
      if (!container || !window.grecaptcha?.render) {
        return;
      }

      if (widgetIdRef.current !== null && window.grecaptcha.reset) {
        try {
          window.grecaptcha.reset(widgetIdRef.current);
          return;
        } catch {
          container.innerHTML = '';
          widgetIdRef.current = null;
        }
      }

      container.innerHTML = '';
      widgetIdRef.current = window.grecaptcha.render(container, {
        sitekey: RECAPTCHA_SITE_KEY,
        callback: (token: string) => setCaptchaToken(token),
        'expired-callback': () => setCaptchaToken(null),
      });
    };

    const existingScript = document.querySelector(
      'script[src="https://www.google.com/recaptcha/api.js?render=explicit"]'
    );

    if (window.grecaptcha?.render) {
      renderWidget();
    } else if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        const timer = window.setInterval(() => {
          if (window.grecaptcha?.render) {
            window.clearInterval(timer);
            renderWidget();
          }
        }, 100);
      };
      document.body.appendChild(script);
    } else {
      const timer = window.setInterval(() => {
        if (window.grecaptcha?.render) {
          window.clearInterval(timer);
          renderWidget();
        }
      }, 100);
      return () => window.clearInterval(timer);
    }
  }, [status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captchaToken) {
      setErrorMsg('Please complete the reCAPTCHA verification before sending.');
      setStatus('error');
      return;
    }

    setErrorMsg('Something went wrong. Please try again or reach me directly on WhatsApp.');
    setStatus('sending');

    const payload = {
      name: form.name.trim().slice(0, 120),
      email: form.email.trim().slice(0, 200),
      phone: form.phone.trim().slice(0, 30) || null,
      service: form.service,
      message: form.message.trim().slice(0, 2000),
    };

    // 1. Save to Supabase
    const { error: dbError } = await supabase
      .from('project_inquiries')
      .insert(payload);

    if (dbError) {
      setStatus('error');
      return;
    }

    try {
      // 2. Send Admin Notification via Web3Forms
      const web3Res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Project Inquiry: ${payload.service} - ${payload.name}`,
          from_name: 'Suraj Negi Portfolio',
          replyto: payload.email,
          name: payload.name,
          email: payload.email,
          phone: payload.phone ?? 'Not provided',
          service: payload.service,
          message: payload.message,
          'g-recaptcha-response': captchaToken,
        }),
      });

      const web3Data = await web3Res.json();
      if (!web3Data.success) {
        setStatus('error');
        return;
      }

      // 3. Send Auto-Reply Confirmation to User via EmailJS
      try {
        const emailJsRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            service_id: EMAILJS_SERVICE_ID,
            template_id: EMAILJS_TEMPLATE_ID,
            user_id: EMAILJS_PUBLIC_KEY,
            template_params: {
              name: payload.name,
              email: payload.email,
              phone: payload.phone ?? 'Not provided',
              service: payload.service,
              message: payload.message,
            },
          }),
        });

        if (!emailJsRes.ok) {
          const errText = await emailJsRes.text();
          console.error('EmailJS auto-reply failed:', emailJsRes.status, errText);
        }
      } catch (emailErr) {
        console.error('EmailJS request error:', emailErr);
      }
    } catch {
      setStatus('error');
      return;
    }

    widgetIdRef.current = null;
    setCaptchaToken(null);
    setStatus('success');
    setForm({ name: '', email: '', phone: '', service: options[0], message: '' });
  };

  return (
    <section id="contact" className={showLeftInfo ? 'bg-slate-950 py-20 sm:py-28' : ''}>
      <div className={showLeftInfo ? 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8' : ''}>
        <div className={showLeftInfo ? 'grid gap-12 lg:grid-cols-2 lg:gap-16' : ''}>
          {showLeftInfo && (
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-brand-400">Contact Us</span>
              <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                Ready to grow your business online?
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-400">
                Call, email or send a quick project message. I will help you choose the right digital
                marketing or website development direction.
              </p>

              <div className="mt-10 space-y-5">
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-brand-300 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm text-slate-400">Call me</div>
                    <div className="font-semibold text-white">{profile.phone}</div>
                  </div>
                </a>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm text-slate-400">Email</div>
                    <div className="mt-1 space-y-1">
                      {profile.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="block font-semibold text-white transition hover:text-brand-300"
                        >
                          {email}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="group flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-emerald-400 transition group-hover:bg-emerald-500 group-hover:text-white">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-sm text-slate-400">WhatsApp</div>
                    <div className="font-semibold text-white">Chat instantly</div>
                  </div>
                </a>
              </div>
            </div>
          )}

          <div className={showLeftInfo ? 'rounded-3xl bg-white p-8 shadow-2xl sm:p-10' : ''}>
            {status === 'success' ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="h-16 w-16 text-emerald-500" />
                <h3 className="mt-5 text-2xl font-bold">Message sent!</h3>
                <p className="mt-2 text-slate-500">
                  Thank you for reaching out. I will get back to you within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 rounded-full bg-brand-600 px-6 py-2.5 font-semibold text-white hover:bg-brand-700"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-700">
                      Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      maxLength={120}
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-700">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      maxLength={30}
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+91 ..."
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Email *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    maxLength={200}
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Service needed *
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => update('service', e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                  >
                    {options.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Project details *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    maxLength={2000}
                    value={form.message}
                    onChange={(e) => update('message', e.target.value)}
                    placeholder="Tell me about your business and goals..."
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
                  />
                </div>

                <div className="pt-1">
                  <div ref={captchaContainerRef} />
                </div>

                {status === 'error' && (
                  <p className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    {errorMsg}
                  </p>
                )}

                <p className="text-center text-xs leading-relaxed text-slate-500">
                  Your details are only used to understand your project and reply to your enquiry.
                </p>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Send Project Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}