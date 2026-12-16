import { CONTACT_EMAIL, REGLAMENTO_URL, STATUS_URL } from '../config'

/** Pie: invita a sumar documentos o sugerencias y enlaza nuestra página del reglamento nuevo. */
export default function Collaborate({ className = '' }: { className?: string }) {
  const link = 'text-paper underline decoration-line underline-offset-4 hover:decoration-accent'
  return (
    <div className={`flex max-w-2xl flex-col gap-6 text-sm text-mute ${className}`}>
      <section aria-label="Colaborar">
        <h2 className="font-display font-bold text-paper">¿Querés colaborar?</h2>
        <p className="mt-1">
          A varias carreras les faltan las correlatividades o los créditos. Entrá a{' '}
          <a href={STATUS_URL} target="_blank" rel="noreferrer" className={link}>
            nuestro GitHub
          </a>{' '}
          y fijate en <span className="text-paper">«Estado de las carreras»</span> qué documentos nos faltan, o mandá un
          mail a{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
            {CONTACT_EMAIL}
          </a>{' '}
          si tenés alguna sugerencia.
        </p>
      </section>
      <section aria-label="Reglamento nuevo">
        <h2 className="font-display font-bold text-paper">¿Y el reglamento nuevo?</h2>
        <p className="mt-1">
          También hicimos una página sobre el reglamento nuevo de la FP-UNA.{' '}
          <a href={REGLAMENTO_URL} target="_blank" rel="noreferrer" className={link}>
            Probá la calculadora
          </a>
          .
        </p>
      </section>
    </div>
  )
}
