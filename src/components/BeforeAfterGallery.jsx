import React from 'react';
import BeforeAfterSlider from './BeforeAfterSlider';

import Before1 from '../assets/Before1.png';
import After1 from '../assets/After1.png';
import Before2 from '../assets/Before2.png';
import After2 from '../assets/After2.png';
import beforeSmile from '../assets/before_smile.png';
import afterSmile from '../assets/after_smile.png';

const CASES = [
  {
    id: 1,
    title: 'Smile Makeover',
    desc: 'Ceramic crowns and veneers for a perfect smile.',
    before: beforeSmile,
    after: afterSmile
  },
  {
    id: 2,
    title: 'Dental Implants',
    desc: 'Full mouth rehabilitation with permanent implants.',
    before: Before1,
    after: After1
  },
  {
    id: 3,
    title: 'Teeth Whitening',
    desc: 'Advanced laser whitening in just one session.',
    before: Before2,
    after: After2
  },
  {
    id: 4,
    title: 'Teeth Alignment',
    desc: 'Clear aligners and braces transformation.',
    before: 'https://via.placeholder.com/600x400/eeeeee/999999?text=Before+Align',
    after: 'https://via.placeholder.com/600x400/dddddd/666666?text=After+Align'
  }
];

export default function BeforeAfterGallery() {
  return (
    <section id="gallery" className="section section-dark reveal">
      <div className="container">
        <div className="section-head text-center">
          <span className="section-subtitle">Real Results</span>
          <h2 className="section-title">Before &amp; After</h2>
          <p className="section-desc" style={{ maxWidth: '600px', margin: '0 auto' }}>
            See the transformative power of expert dental care. Slide to compare our patients' smiles before and after their treatments at Dental Arts.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
          {CASES.map((item) => (
            <div key={item.id} className="service-card reveal" style={{ overflow: 'hidden', padding: 0 }}>
              <div style={{ height: '250px', position: 'relative' }}>
                <BeforeAfterSlider 
                  beforeImage={item.before} 
                  afterImage={item.after} 
                />
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--c-text)' }}>{item.title}</h3>
                <p style={{ color: 'var(--c-text-muted)', fontSize: '0.95rem', margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
