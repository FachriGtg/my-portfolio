
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Award,
  ExternalLink,
  X,
  ZoomIn,
  FileText,
} from 'lucide-react'

import certificates from '../data/certificates'

export default function Certificates() {
  const [selected, setSelected] = useState(null)

  const isPdf = cert => {
    return cert.type === 'pdf' || cert.image?.toLowerCase().endsWith('.pdf')
  }

  return (
    <section id="certificates" className="cert-section">

      {/* HEADING */}
      <div className="cert-heading reveal">
        <span className="cert-label">04 / ACHIEVEMENTS</span>

        <h2>
          My <span>Certificates.</span>
        </h2>

        <p>
          A collection of my learning journey, achievements,
          and skills I've developed along the way.
        </p>
      </div>

      {/* CERTIFICATE GRID */}
      <motion.div layout className="cert-grid">
        <AnimatePresence mode="popLayout">
          {certificates.map((cert, index) => (
            <motion.article
              layout
              key={cert.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              whileHover={{ y: -7 }}
              className="cert-card"
            >
              <button
                onClick={() => setSelected(cert)}
                className="cert-card-button"
              >

                {/* THUMBNAIL */}
                <div className={`cert-image ${isPdf(cert) ? 'cert-pdf-thumb' : ''}`}>

                  {isPdf(cert) ? (
                    <div className="cert-pdf-preview">
                      <div className="cert-pdf-icon">
                        <FileText size={48} />
                        <span>PDF</span>
                      </div>
                      <p>PDF DOCUMENT</p>
                      <small>Click to preview</small>
                    </div>
                  ) : (
                    <img
                      src={cert.image}
                      alt={cert.title}
                      onError={e => {
                        e.currentTarget.style.opacity = '0'
                      }}
                    />
                  )}

                  <div className="cert-image-overlay" />

                  <span className="cert-category">
                    {cert.category}
                  </span>

                  <div className="cert-zoom">
                    {isPdf(cert) ? (
                      <FileText size={24} />
                    ) : (
                      <ZoomIn size={24} />
                    )}
                  </div>
                </div>

                {/* INFORMATION */}
                <div className="cert-info">
                  <div className="cert-date">
                    <Award size={16} />
                    <span>{cert.date}</span>
                  </div>

                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>

                  <div className="cert-view">
                    {isPdf(cert) ? 'VIEW PDF CERTIFICATE' : 'VIEW CERTIFICATE'}
                    <span>↗</span>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* EMPTY STATE */}
      {certificates.length === 0 && (
        <p className="cert-empty">
          No certificates found.
        </p>
      )}

      {/* PREVIEW MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="cert-modal-content"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              onClick={e => e.stopPropagation()}
            >

              {/* MODAL HEADER */}
              <div className="cert-modal-header">
                <div>
                  <span className="cert-label">
                    CERTIFICATE PREVIEW
                  </span>

                  <h3>{selected.title}</h3>

                  <p>
                    {selected.issuer} · {selected.date}
                  </p>
                </div>

                <button
                  onClick={() => setSelected(null)}
                  className="cert-close"
                  aria-label="Close preview"
                >
                  <X size={21} />
                </button>
              </div>

              {/* PDF OR IMAGE PREVIEW */}
              {isPdf(selected) ? (
                <iframe
                  src={`${selected.image}#toolbar=1&navpanes=0`}
                  title={selected.title}
                  className="cert-modal-pdf"
                />
              ) : (
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="cert-modal-image"
                />
              )}

              {/* ACTION BUTTONS */}
              <div className="cert-modal-actions">

                {isPdf(selected) && (
                  <a
                    href={selected.image}
                    target="_blank"
                    rel="noreferrer"
                    className="cert-verify"
                  >
                    OPEN PDF IN NEW TAB
                    <ExternalLink size={16} />
                  </a>
                )}

                {selected.credential && (
                  <a
                    href={selected.credential}
                    target="_blank"
                    rel="noreferrer"
                    className="cert-verify"
                  >
                    VERIFY CERTIFICATE
                    <ExternalLink size={16} />
                  </a>
                )}

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  )
}
