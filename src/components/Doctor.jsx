import React from 'react';
import doctorImg from '../assets/dr-venkatesh.jpg';

export default function Doctor() {
  return (
    <section id="doctor" className="doctor-section" style={{ background: 'var(--off-white)', padding: '120px 0' }}>
      <div className="container">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Meet the Experts</div>
          <h2 className="section-title">
            Our Medical <span className="text-grad">Professionals</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Highly qualified specialists committed to your oral health and comfortable treatments.
          </p>
        </div>

        {/* Doctor 1: Dr. J. Sakthivel */}
        <div className="doctor-card reveal" style={{ marginBottom: '40px' }}>
          {/* Image Side */}
          <div className="doctor-image-side">
            <img
              src={doctorImg}
              alt="Dr. J. Sakthivel MDS (Prostho) Chief Implantologist and Surgeon at Dental Arts"
              loading="lazy"
            />
            <div className="doctor-image-overlay" />
            <div className="doctor-image-badge">
              <div className="dib-name">Dr. J. Sakthivel</div>
              <div className="dib-role">MDS (Prostho) — Chief Surgeon &amp; Implantologist</div>
            </div>
          </div>

          {/* Info Side */}
          <div className="doctor-info-side">
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <span className="tag tag-mint">Chief Surgeon</span>
              <span className="tag tag-blue">MDS (Prostho)</span>
            </div>

            <h3 style={{ fontSize: '2.1rem', fontWeight: 900, marginTop: '8px', marginBottom: '12px', lineHeight: 1.15 }}>
              Dr. J. Sakthivel <span className="text-grad">MDS (Prostho)</span>
            </h3>

            {/* Credentials / Certifications List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-body)' }}>
                <span style={{ color: 'var(--blue)', fontSize: '1.2rem' }}>🎓</span>
                Master in Implantology (Ny uni, USA)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-body)' }}>
                <span style={{ color: 'var(--blue)', fontSize: '1.2rem' }}>📜</span>
                Diplomate (Laser Dentistry)
              </div>
            </div>

            <blockquote className="doctor-quote" style={{ margin: '0 0 24px 0' }}>
              "My goal is to provide thorough explanations of all clinical procedures and deliver professional treatment tailored to each patient's individual needs."
            </blockquote>

            <p className="doctor-bio-text" style={{ marginBottom: '32px' }}>
              Dr. J. Sakthivel is a highly distinguished Prosthodontist and Implantologist with over 25 years of clinical expertise, currently practicing at Dental Arts, Tirupur. Having mastered implantology from New York University (USA) and earned a Diplomate in Laser Dentistry, he specializes in advanced dental implants, full-mouth reconstructions, painless laser surgeries, and complex rehabilitation.
            </p>

            <div className="doctor-stats-row" style={{ paddingTop: '24px' }}>
              <div className="ds-item">
                <div className="ds-num">25+</div>
                <div className="ds-label">Years Exp</div>
              </div>
              <div className="ds-item">
                <div className="ds-num">6k+</div>
                <div className="ds-label">Happy Smiles</div>
              </div>
              <div className="ds-item">
                <div className="ds-num">NYU</div>
                <div className="ds-label">Alumnus</div>
              </div>
            </div>
          </div>
        </div>



      </div>
    </section>
  );
}
