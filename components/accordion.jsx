'use client';
import { useState } from 'react';

export default function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="acc">
      {items.map((item, i) => (
        <div key={item.q} className="acc__item" data-open={open === i ? 'true' : 'false'}>
          <button className="acc__btn" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{item.q}</span>
            <span aria-hidden="true">+</span>
          </button>
          <div className="acc__panel"><p>{item.a}</p></div>
        </div>
      ))}
    </div>
  );
}
