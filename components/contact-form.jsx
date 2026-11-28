'use client';
import { useState } from 'react';
import site from '@/content/site';

export default function ContactForm({ fields }) {
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({});
  const set = (k) => (e) => setValues({ ...values, [k]: e.target.value });
  if (sent) {
    return (
      <div className="form__ok">
        <strong>Thanks — that's captured.</strong>
        <p className="small" style={{ marginTop: 8 }}>
          This is a demonstration form: nothing is sent to a server. On a live build it would reach {site.name} at {site.contact.email}.
        </p>
      </div>
    );
  }
  return (
    <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
      <div className="form__row">
        <div className="field">
          <label htmlFor="cf-name">Name</label>
          <input id="cf-name" required value={values.name || ''} onChange={set('name')} autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email</label>
          <input id="cf-email" type="email" required value={values.email || ''} onChange={set('email')} autoComplete="email" />
        </div>
      </div>
      <div className="form__row">
        <div className="field">
          <label htmlFor="cf-phone">Phone</label>
          <input id="cf-phone" value={values.phone || ''} onChange={set('phone')} autoComplete="tel" />
        </div>
        <div className="field">
          <label htmlFor="cf-type">{fields?.label || 'Enquiry type'}</label>
          <select id="cf-type" value={values.type || ''} onChange={set('type')}>
            <option value="">Select…</option>
            {(fields?.options || ['General enquiry']).map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="cf-msg">Message</label>
        <textarea id="cf-msg" required value={values.message || ''} onChange={set('message')} />
      </div>
      <button type="submit" className="btn">Send enquiry</button>
      <p className="form__note">We reply within two working days. Demonstration form — no data leaves this page.</p>
    </form>
  );
}
