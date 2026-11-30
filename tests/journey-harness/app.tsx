/**
 * A small clickable journey built from ../../templates. It exists so the templates can be tested
 * in a real browser (focus, titles, links, kept answers), not as a starting point for a real service.
 * Validation here is client-side to keep the harness small. Real services must also validate on the server.
 */
import { useEffect, useState } from 'react';
import type { FC, FormEvent, ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router';
import { StartPage } from '../../templates/StartPage';
import {
  CheckboxesQuestion, ChooseOneQuestion, DateQuestion, FullNameQuestion, YesNoQuestion, pageTitle,
} from '../../templates/QuestionPages';
import { ResultCanApply, ResultCannotApply } from '../../templates/ResultPages';
import { InterruptionPage, SafetyPage, SensitiveShell } from '../../templates/SensitiveService';
import type { Errors } from '../../templates/QuestionPages';
import { CheckAnswers, Confirmation } from '../../templates/CheckAnswersAndConfirmation';
import { PageNotFound } from '../../templates/ErrorPages';

type State = { fullName: string; hasPremises: string; eventSize: string; day: string; month: string; year: string; vehicles: string[] };
const empty: State = { fullName: '', hasPremises: '', eventSize: '', day: '', month: '', year: '', vehicles: [] };

const useTitle = (page: string, hasError: boolean) =>
  useEffect(() => {
    document.title = pageTitle(page, hasError);
  }, [page, hasError]);

const form = (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  return new FormData(e.currentTarget);
};

const validateDate = (d: string, m: string, y: string, now = new Date()): Errors => {
  const label = 'Date of the event';
  if (!d && !m && !y) return { eventDate: { kind: 'date', message: 'Enter the date of the event' } };
  const missing = (['day', 'month', 'year'] as const).filter((k) => !{ day: d, month: m, year: y }[k]);
  if (missing.length)
    return { eventDate: { kind: 'date', field: missing[0], message: `${label} must include a ${missing.join(' and a ')}` } };
  const di = Number(d), mi = Number(m), yi = Number(y);
  const dt = new Date(yi, mi - 1, di);
  if (!Number.isInteger(di) || !Number.isInteger(mi) || !Number.isInteger(yi) || dt.getDate() !== di || dt.getMonth() !== mi - 1 || y.length !== 4)
    return { eventDate: { kind: 'date', message: `${label} must be a real date` } };
  if (dt <= now) return { eventDate: { kind: 'date', message: `${label} must be in the future` } };
  return {};
};

const Journey: FC = () => {
  const [s, setS] = useState<State>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [params] = useSearchParams();
  const go = useNavigate();
  const changing = params.get('change') === '1';
  const next = (to: string) => {
    setErrors({});
    go(changing ? '/check-answers' : to);
  };
  const fail = (e: Errors) => setErrors(e);
  const path = useLocation().pathname;
  // clear errors when moving page
  useEffect(() => setErrors({}), [path]);
  const hasErr = Object.keys(errors).length > 0;

  let title = '';
  const view = ((): ReactElement => {
  switch (path) {
    case '/':
      title = 'Apply for a licence';
      return <StartPage />;
    case '/full-name':
      title = 'What is your full name?';
      return (
        <FullNameQuestion backHref="/" errors={errors} defaultValue={s.fullName}
          onSubmit={(e) => {
            const v = String(form(e).get('fullName') ?? '').trim();
            setS({ ...s, fullName: v });
            v ? next('/has-premises') : fail({ fullName: { message: 'Enter your full name' } });
          }} />
      );
    case '/has-premises':
      title = 'Do you have a premises licence?';
      return (
        <YesNoQuestion backHref="/full-name" errors={errors} selected={s.hasPremises}
          onSubmit={(e) => {
            const v = String(form(e).get('hasPremises') ?? '');
            setS({ ...s, hasPremises: v });
            v ? next('/event-size') : fail({ hasPremises: { kind: 'radios', message: 'Select yes if you have a premises licence' } });
          }} />
      );
    case '/event-size':
      title = 'How many people will attend?';
      return (
        <ChooseOneQuestion backHref="/has-premises" errors={errors} selected={s.eventSize}
          onSubmit={(e) => {
            const v = String(form(e).get('eventSize') ?? '');
            setS({ ...s, eventSize: v });
            v ? next('/event-date') : fail({ eventSize: { kind: 'radios', message: 'Select how many people will attend' } });
          }} />
      );
    case '/event-date':
      title = 'What date is the event?';
      return (
        <DateQuestion backHref="/event-size" errors={errors} defaultValue={{ day: s.day, month: s.month, year: s.year }}
          onSubmit={(e) => {
            const f = form(e);
            const [day, month, year] = ['day', 'month', 'year'].map((k) => String(f.get(`eventDate[${k}]`) ?? '').trim());
            setS({ ...s, day, month, year });
            const err = validateDate(day, month, year);
            Object.keys(err).length ? fail(err) : next('/check-answers');
          }} />
      );
    case '/vehicles':
      title = 'Which of these do you own?';
      return (
        <CheckboxesQuestion backHref="/" errors={errors} selected={s.vehicles}
          onSubmit={(e) => {
            const v = form(e).getAll('vehicles').map(String);
            setS({ ...s, vehicles: v });
            v.length ? next('/result-yes') : fail({ vehicles: { kind: 'checkboxes', message: "Select the vehicles you own, or select 'None of these'" } });
          }} />
      );
    case '/result-yes':
      title = 'You can apply for a parking permit';
      return <ResultCanApply startHref="/" />;
    case '/result-no':
      title = 'You cannot apply for a parking permit';
      return <ResultCannotApply reason="You do not live in a zone where permits are available." />;
    case '/sensitive':
      title = 'You can leave this service quickly at any time';
      return <InterruptionPage continueHref="/sensitive/report" safetyHref="/sensitive/safety" />;
    case '/sensitive/report':
      title = 'Describe the concern';
      return (
        <SensitiveShell backHref="/sensitive">
          <h1 className="govuk-heading-l">Describe the concern</h1>
          <p className="govuk-body">Tell us what has happened.</p>
        </SensitiveShell>
      );
    case '/sensitive/safety':
      title = 'How to stay safe online';
      return <SafetyPage />;
    case '/check-answers':
      title = 'Check your answers before sending your application';
      return (
        <CheckAnswers
          answers={{ fullName: s.fullName, phone: 'Not provided', eventDate: `${s.day} ${s.month} ${s.year}` }}
          onSubmit={(e) => { e.preventDefault(); go('/confirmation'); }} />
      );
    case '/confirmation':
      title = 'Application complete';
      return <Confirmation reference="HDJ2123F" />;
    default:
      title = 'Page not found';
      return <PageNotFound />;
  }
  })();
  useTitle(title, hasErr);
  return view;
};

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route path="*" element={<Journey />} />
    </Routes>
  </BrowserRouter>,
);
