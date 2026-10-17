'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { interestOptions, site } from '../content';

type RequestState = { status: 'editing' } | { status: 'confirmed'; firstName: string };

export function VisitSection() {
  const [request, setRequest] = useState<RequestState>({ status: 'editing' });
  const firstNameInput = useRef<HTMLInputElement>(null);
  const confirmation = useRef<HTMLDivElement>(null);
  const focusAfterRender = useRef<'confirmation' | 'form' | null>(null);

  useEffect(() => {
    if (focusAfterRender.current === 'confirmation') confirmation.current?.focus();
    if (focusAfterRender.current === 'form') firstNameInput.current?.focus();
    focusAfterRender.current = null;
  }, [request]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Demo only: read the name for the message, then discard everything.
    const firstName = String(new FormData(event.currentTarget).get('firstName') ?? '').trim();
    focusAfterRender.current = 'confirmation';
    setRequest({ status: 'confirmed', firstName });
  };

  const startOver = () => {
    focusAfterRender.current = 'form';
    setRequest({ status: 'editing' });
  };

  return (
    <section id='visit' className='visit section' aria-labelledby='visit-title'>
      <div className='visit__intro'>
        <h2 id='visit-title' className='section-title'>
          Book a visit to the show terrace
        </h2>
        <p className='prose'>
          Tell us who you are and what you’re looking for, and we’ll suggest a
          time to walk the terraces at {site.address}.
        </p>
        <p className='visit__demo-note'>
          This is a concept site. The form works in your browser only: nothing
          you type is sent, saved or shared.
        </p>
      </div>

      {request.status === 'confirmed' ? (
        <div ref={confirmation} className='visit-confirmation' role='status' tabIndex={-1}>
          <h3>
            {request.firstName ? `Thanks, ${request.firstName}.` : 'Thanks.'} Your request
            was recorded in this page only.
          </h3>
          <p>
            This is a demo, so no visit has been booked and nobody will contact
            you. Nothing was sent or stored — reloading the page clears it.
          </p>
          <button type='button' className='button button--secondary' onClick={startOver}>
            Start a new request
          </button>
        </div>
      ) : (
        <form className='visit-form' onSubmit={onSubmit}>
          <div className='visit-form__row'>
            <div className='field'>
              <label htmlFor='visit-first-name'>First name</label>
              <input
                ref={firstNameInput}
                id='visit-first-name'
                name='firstName'
                autoComplete='given-name'
                required
              />
            </div>
            <div className='field'>
              <label htmlFor='visit-last-name'>Last name</label>
              <input id='visit-last-name' name='lastName' autoComplete='family-name' required />
            </div>
          </div>
          <div className='field'>
            <label htmlFor='visit-email'>Email address</label>
            <input
              id='visit-email'
              name='email'
              type='email'
              autoComplete='email'
              required
              aria-describedby='visit-email-hint'
            />
            <p id='visit-email-hint' className='field__hint'>
              For example, name@example.com
            </p>
          </div>
          <div className='field'>
            <label htmlFor='visit-interest'>I’m interested in</label>
            <select id='visit-interest' name='interest' defaultValue={interestOptions[0]}>
              {interestOptions.map(option => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className='field field--check'>
            <input id='visit-consent' name='consent' type='checkbox' required />
            <label htmlFor='visit-consent'>
              I understand this is a concept demo and my details won’t be sent
              anywhere.
            </label>
          </div>
          <p className='field__hint'>All fields except “interested in” are required.</p>
          <button type='submit' className='button button--primary'>
            Request a visit
          </button>
        </form>
      )}
    </section>
  );
}
