import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { profile } from '../data.js';
import { Alert, ArrowUpRight, Check, GitHub, LinkedIn, Loader, Send } from './Icons.jsx';
import './Contact.css';

const EMAILJS = {
    service: 'service_adtymsk',
    template: 'template_wk1mxi1',
    publicKey: 'TBIQUBKGUAORtB2gj',
};

const empty = { name: '', email: '', message: '' };

function validate(values) {
    const errors = {};
    if (!values.name.trim()) errors.name = 'Please tell me your name.';
    if (!values.email.trim()) errors.email = 'An email is needed so I can reply.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'That email doesn’t look quite right.';
    if (values.message.trim().length < 10) errors.message = 'A message of at least 10 characters, please.';
    return errors;
}

export default function Contact() {
    const [values, setValues] = useState(empty);
    const [touched, setTouched] = useState({});
    const [status, setStatus] = useState('idle'); // idle | sending | success | error

    const errors = validate(values);
    const showError = (field) => touched[field] && errors[field];

    const onChange = (e) => {
        setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
        if (status === 'success' || status === 'error') setStatus('idle');
    };
    const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }));

    const onSubmit = async (e) => {
        e.preventDefault();
        setTouched({ name: true, email: true, message: true });
        if (Object.keys(errors).length) {
            const first = ['name', 'email', 'message'].find((f) => errors[f]);
            document.getElementById(`contact-${first}`)?.focus();
            return;
        }

        setStatus('sending');
        try {
            await emailjs.send(EMAILJS.service, EMAILJS.template, {
                // field names match the EmailJS template: {{name}}, {{email}}, {{title}}, {{time}}, {{message}}
                name: values.name,
                email: values.email,
                title: `Portfolio message from ${values.name}`,
                time: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }),
                message: values.message,
            }, EMAILJS.publicKey);
            setValues(empty);
            setTouched({});
            setStatus('success');
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    const field = (name, label, { as: Tag = 'input', ...rest } = {}) => {
        const err = showError(name);
        return (
            <div className={`field${err ? ' has-error' : ''}`}>
                <label htmlFor={`contact-${name}`}>{label}</label>
                <Tag id={`contact-${name}`} name={name} value={values[name]} onChange={onChange}
                    onBlur={onBlur} aria-invalid={err ? 'true' : 'false'}
                    aria-describedby={err ? `contact-${name}-error` : undefined} {...rest} />
                {err && (
                    <p id={`contact-${name}-error`} className="field-error">
                        <Alert width={14} height={14} /> {err}
                    </p>
                )}
            </div>
        );
    };

    return (
        <section id="contact" className="section container" aria-labelledby="contact-title">
            <div className="tile contact-card" data-reveal>
                <div className="contact-intro">
                    <p className="eyebrow">03 - Contact</p>
                    <h2 id="contact-title" className="section-title">
                        Have a project in mind? <span className="text-gradient">Let&apos;s talk.</span>
                    </h2>
                    <p className="muted">
                        Whether it&apos;s a role, a collaboration or just a question about one of my
                        projects - drop me a message and I&apos;ll get back to you.
                    </p>
                    <ul className="contact-links">
                        <li>
                            <a href={profile.linkedin} target="_blank" rel="noreferrer">
                                <LinkedIn /> <span>LinkedIn</span> <ArrowUpRight width={16} height={16} />
                            </a>
                        </li>
                        <li>
                            <a href={profile.github} target="_blank" rel="noreferrer">
                                <GitHub /> <span>GitHub</span> <ArrowUpRight width={16} height={16} />
                            </a>
                        </li>
                    </ul>
                </div>

                <form className="contact-form" onSubmit={onSubmit} noValidate>
                    <div className="field-row">
                        {field('name', 'Name', { type: 'text', autoComplete: 'name', placeholder: 'Jane Doe' })}
                        {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'jane@company.com' })}
                    </div>
                    {field('message', 'Message', { as: 'textarea', rows: 5, placeholder: 'Tell me a bit about what you need…' })}

                    <div className="form-footer">
                        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}
                            aria-busy={status === 'sending'}>
                            {status === 'sending'
                                ? <><Loader className="spin" /> Sending…</>
                                : <>Send message <Send width={18} height={18} /></>}
                        </button>
                        <p className={`form-status is-${status}`} role="status" aria-live="polite">
                            {status === 'success' && <><Check width={16} height={16} /> Thanks! Your message was sent.</>}
                            {status === 'error' && <><Alert width={16} height={16} /> Something went wrong - please try again.</>}
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
}
