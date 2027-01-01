'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import {
  businessDeliveryError, businessHealthSchema, businessHealthSchemaEn, businessNotesLimit,
  buildBusinessHealthLeadPayload, isBusinessHealthLeadSuccess,
  type BusinessHealthLocale, type BusinessHealthValues,
} from '@/lib/business-health-lead';
import { submitLead } from '@/lib/submit-lead';
import { trackHealthProposal } from '@/lib/analytics';
import { ReferralLink } from '@/components/extranjeros/blueprint-referral';
import form from './business-health-form.module.css';
import s from './business-health-rebuild/styles-delivery.module.css';

type FieldName = keyof BusinessHealthValues;
const firstStep = ['profile', 'company', 'teamSize', 'province', 'coverage'] as const;
const secondStep = ['fullName', 'email', 'phone', 'startDate', 'financing', 'message', 'consent'] as const;
function fieldId(name: FieldName) {
  const aliases: Partial<Record<FieldName, string>> = { teamSize: 'size', fullName: 'name', startDate: 'date' };
  return 'health-' + (aliases[name] || name);
}
const optional = ['startDate', 'financing', 'message'];

export function BusinessHealthForm({ locale, coverage, onCoverage }: {
  locale: BusinessHealthLocale;
  coverage?: string;
  onCoverage?: (value: string) => void;
}) {
  const en = locale === 'en';
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState('');
  const pending = useRef(false);
  const started = useRef(false);
  const success = useRef<HTMLDivElement>(null);
  const details = useRef<HTMLDetailsElement>(null);
  const alert = useRef<HTMLParagraphElement>(null);
  const {
    register, handleSubmit, trigger, watch, setValue, setFocus, clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<BusinessHealthValues>({
    resolver: zodResolver(en ? businessHealthSchemaEn : businessHealthSchema),
    defaultValues: { consent: false, website: '', coverage: '' },
    shouldFocusError: false,
  });
  const profile = watch('profile');
  const notes = watch('message') || '';
  const count = notes.length;
  const tooLong = count > businessNotesLimit;
  const noteError = tooLong
    ? en ? 'Shorten your notes to 1,000 characters or fewer.' : 'Reduce las observaciones a un máximo de 1.000 caracteres.'
    : errors.message?.message;

  useEffect(() => {
    if (coverage) setValue('coverage', coverage, { shouldValidate: false });
  }, [coverage, setValue]);

  useEffect(() => {
    function chooseProfile(event: MouseEvent) {
      if (!(event.target instanceof Element) || sent || pending.current || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = event.target.closest<HTMLAnchorElement>('a[data-business-profile]');
      const choice = link?.dataset.businessProfile;
      if (!link || (choice !== 'autonomo' && choice !== 'empresa')) return;
      setValue('profile', choice, { shouldDirty: true });
      clearErrors(['profile', 'company']);
      setStep(1);
      if (link.hash === '#solicitar-estudio') requestAnimationFrame(() => setFocus('profile'));
    }
    document.addEventListener('click', chooseProfile);
    return () => document.removeEventListener('click', chooseProfile);
  }, [clearErrors, sent, setFocus, setValue]);

  useEffect(() => { if (sent) success.current?.focus(); }, [sent]);
  useEffect(() => { if (serverError) alert.current?.focus(); }, [serverError]);

  function field(name: FieldName) {
    const invalid = name === 'message' ? Boolean(noteError) : Boolean(errors[name]);
    const description = [
      name === 'message' ? 'health-count' : '',
      invalid ? 'health-error-' + name : '',
    ].filter(Boolean).join(' ');
    return {
      ...register(name, name === 'coverage' ? { onChange: event => onCoverage?.(event.target.value) } : {}),
      id: fieldId(name),
      required: !optional.includes(name) && (name !== 'company' || profile === 'empresa'),
      'aria-invalid': invalid,
      'aria-describedby': description || undefined,
    };
  }
  function error(name: FieldName) {
    const message = name === 'message' ? noteError : errors[name]?.message;
    return message ? <p id={'health-error-' + name} className={s.fieldError} role="alert">{message}</p> : null;
  }
  function label(name: FieldName, text: string) {
    return <label htmlFor={fieldId(name)}>{text}{' '}
      {optional.includes(name) || (name === 'company' && profile !== 'empresa')
        ? <small>{en ? '(optional)' : '(opcional)'}</small>
        : <span aria-hidden="true">*</span>}
    </label>;
  }
  function select(name: FieldName, text: string, choices: string[]) {
    return <div key={name}>
      {label(name, text)}
      <select {...field(name)}>
        <option value="">{en ? 'Select an option' : 'Selecciona una opción'}</option>
        {choices.map(option => <option key={option}>{option}</option>)}
      </select>
      {error(name)}
    </div>;
  }
  function showField(next: number, name: FieldName) {
    setStep(next);
    if (optional.includes(name) && details.current) details.current.open = true;
    requestAnimationFrame(() => setFocus(name));
  }
  function invalid(fields: FieldErrors<BusinessHealthValues>) {
    trackHealthProposal('validation');
    const first = firstStep.find(name => fields[name]);
    if (first) return showField(1, first);
    const second = secondStep.find(name => fields[name]);
    if (second) showField(2, second);
    else setServerError(businessDeliveryError(locale));
  }
  async function next() {
    if (await trigger([...firstStep], { shouldFocus: true })) showField(2, 'fullName');
    else trackHealthProposal('validation');
  }
  function start() {
    if (!started.current) started.current = trackHealthProposal('started');
  }
  function deliveryError(status?: number) {
    pending.current = false;
    setServerError(businessDeliveryError(locale, status));
    trackHealthProposal('delivery');
  }
  async function send(values: BusinessHealthValues) {
    if (values.website || pending.current) return;
    pending.current = true;
    setServerError('');
    try {
      const payload = buildBusinessHealthLeadPayload(values, locale, { url: window.location.href, referrer: document.referrer });
      const response = await submitLead('salud-empresas', payload);
      if (!response.ok || !isBusinessHealthLeadSuccess(response.ok, await response.json())) {
        return deliveryError(response.status);
      }
    } catch {
      return deliveryError();
    }
    setSent(true);
    trackHealthProposal('submitted');
  }

  return <div className={s.formCard + " " + form.formCard} data-health-form={locale}>
    {sent ? <div className={s.formSuccess} role="status" tabIndex={-1} ref={success}>
      <CheckCircle2 size={38} aria-hidden="true" />
      <h3>{en ? 'Request received' : 'Consulta recibida'}</h3>
      <p>{en ? 'We will review your details and contact you to discuss the next steps.' : 'Revisaremos la información y contactaremos contigo para completar lo necesario.'}</p>
      <p>{en ? 'Your request does not start a policy or guarantee acceptance.' : 'Este envío no contrata un seguro ni implica aceptación del riesgo.'}</p>
    </div> : <>
      <div className={s.formSteps} aria-label={en ? `Step ${step} of 2` : `Paso ${step} de 2`}>
        <span data-active={step === 1}>{en ? '01 · Your team' : '01 · Tu equipo'}</span>
        <span data-active={step === 2}>{en ? '02 · Contact details' : '02 · Hablemos'}</span>
      </div>
      <form noValidate aria-label={en ? 'Business health insurance review' : 'Solicitud de estudio de salud'}
        onFocusCapture={start}
        onChange={start}
        onSubmit={event => {
          event.preventDefault();
          if (step === 1) void next();
          else if (!pending.current) void handleSubmit(send, invalid)(event);
        }}>
        <div className={s.honeypot} aria-hidden="true">
          <label htmlFor="health-website">{en ? 'Leave this field empty' : 'Deja este campo vacío'}</label>
          <input id="health-website" tabIndex={-1} autoComplete="off" {...register('website')} />
        </div>
        <p className={s.formHint}>{en ? '* Required fields' : '* Campos obligatorios'}</p>
        <div hidden={step !== 1}>
          <h3>{en ? 'Who needs cover?' : 'Primero, tu equipo.'}</h3>
          <p className={s.formHint}>{en ? 'You can choose your coverage later.' : 'No hace falta tener decidida la cobertura.'}</p>
          <div className={s.formGrid}>
            <div>
              {label('profile', en ? 'Profile' : 'Perfil')}
              <select {...field('profile')}>
                <option value="">{en ? 'Select a profile' : 'Selecciona'}</option>
                <option value="empresa">{en ? 'I represent a business' : 'Represento una empresa'}</option>
                <option value="autonomo">{en ? 'I’m self-employed' : 'Soy autónomo'}</option>
              </select>
              {error('profile')}
            </div>
            <div>{label('company', en ? 'Business name' : 'Empresa')}<input autoComplete="organization" {...field('company')} />{error('company')}</div>
            {select('teamSize', en ? 'Number of people' : 'Personas a incluir', [
              en ? 'Only me' : 'Solo para mí', '2', '3–5', '6–10', '11–25',
              en ? 'More than 25' : 'Más de 25', en ? 'I don’t know yet' : 'Aún no lo sé',
            ])}
            <div>{label('province', en ? 'Province' : 'Provincia')}<input autoComplete="address-level1" {...field('province')} />{error('province')}</div>
            <div className={s.wideField}>
              {select('coverage', en ? 'Coverage to review' : 'Cobertura a estudiar', en
                ? ['Outpatient', 'Comprehensive with hospital cover', 'Reimbursement', 'I want to compare options', 'I don’t know yet']
                : ['Ambulatoria', 'Completa con hospitalización', 'Reembolso', 'Quiero comparar opciones', 'Aún no lo sé'])}
            </div>
          </div>
          {profile === 'autonomo' && <p className={s.soloHelp}>
            {en ? 'If you only need cover for yourself, you can also review ' : 'Si solo es para ti, también puedes revisar '}
            <ReferralLink href={en ? '/en/insurance/health' : '/seguros/salud'}>{en ? 'individual health insurance' : 'salud individual'}</ReferralLink>.
          </p>}
          <button type="button" className={s.primary} onClick={() => void next()}>
            {en ? 'Continue to contact details' : 'Continuar con mi contacto'} <ArrowRight size={18} aria-hidden="true" />
          </button>
          <p className={s.formFoot}>{en ? 'No details are sent at this step.' : 'En este paso no se envía ningún dato.'}</p>
        </div>
        <div hidden={step !== 2}>
          <h3>{en ? 'How can we reach you?' : '¿Cómo hablamos contigo?'}</h3>
          <div className={s.formGrid}>
            <div className={s.wideField}>{label('fullName', en ? 'Full name' : 'Nombre y apellidos')}<input autoComplete="name" {...field('fullName')} />{error('fullName')}</div>
            <div>{label('email', 'Email')}<input type="email" autoComplete="email" {...field('email')} />{error('email')}</div>
            <div>{label('phone', en ? 'Phone' : 'Teléfono')}<input type="tel" autoComplete="tel" {...field('phone')} />{error('phone')}</div>
          </div>
          <details className={s.optionalFields} ref={details}>
            <summary>{en ? 'Add a start date, contribution or notes' : 'Añadir fecha, aportación u observaciones'} <span aria-hidden="true">+</span></summary>
            <div className={s.formGrid}>
              {select('startDate', en ? 'Expected start' : 'Fecha prevista', en
                ? ['As soon as possible', 'Within 3 months', 'Later', 'Information only']
                : ['Lo antes posible', 'En 1–3 meses', 'En la próxima renovación'])}
              {select('financing', en ? 'Business contribution' : 'Aportación', en
                ? ['Business pays all or part', 'Flexible remuneration', 'Shared contribution', 'Not decided']
                : ['Paga la empresa', 'Aportación compartida', 'Paga el empleado', 'Estudiar retribución flexible'])}
              <div className={s.wideField}>
                {label('message', en ? 'Notes' : 'Observaciones')}
                <textarea rows={3} placeholder={en ? 'Do not include medical or health information.' : 'Sin datos médicos.'} {...field('message')} />
                <p id="health-count" className={s.formHint} aria-live="polite" aria-atomic="true">
                  {count} / {businessNotesLimit} {en ? 'characters' : 'caracteres'}
                </p>
                {error('message')}
              </div>
            </div>
          </details>
          <label className={s.consent}>
            <input type="checkbox" {...field('consent')} />
            <span>{en ? 'I agree that my data may be used to answer my enquiry and guide me about relevant options. See the ' : 'Acepto que VPI utilice mis datos para responder a esta consulta. He leído la '}
              <a href={en ? '/en/privacy' : '/privacidad'}>{en ? 'privacy policy' : 'política de privacidad'}</a>. *
            </span>
          </label>
          {error('consent')}
          {serverError && <p className={s.serverError} role="alert" ref={alert} tabIndex={-1}>
            {serverError}{' '}
            <ReferralLink href={en ? '/en/contact' : '/contacto'}>{en ? 'Contact VPI' : 'Contactar con VPI'}</ReferralLink>
          </p>}
          <div className={s.formActions}>
            <button type="button" className={s.backButton} onClick={() => showField(1, 'profile')} disabled={isSubmitting}>
              <ArrowLeft size={16} aria-hidden="true" />{en ? 'Back' : 'Volver'}
            </button>
            <button className={s.primary} type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
              {isSubmitting
                ? <>{en ? 'Sending' : 'Enviando'} <Loader2 size={18} className={s.spinner} aria-hidden="true" /></>
                : <>{en ? 'Request a review' : 'Solicitar estudio'} <ArrowRight size={18} aria-hidden="true" /></>}
            </button>
          </div>
          <p className={s.formFoot}>{en ? 'This enquiry does not start a policy or guarantee acceptance. Please do not send medical documents.' : 'La solicitud no implica contratación ni aceptación automática del riesgo. No adjuntes documentación médica.'}</p>
        </div>
      </form>
    </>}
  </div>;
}
