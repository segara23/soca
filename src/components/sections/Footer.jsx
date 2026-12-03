import { site, waLink } from '../../data/site.js'
import { anchorProps } from '../../lib/scroll.js'
import { WordReveal } from '../ui/WordReveal.jsx'

const { footer, contact } = site
const YEAR = new Date().getFullYear()

const LINK =
  'inline-flex min-h-11 items-center text-small text-bone/80 transition-[color,opacity] duration-tap ease-soft active:opacity-75 pointer-fine:hover:text-brass'

function Column({ title, children }) {
  return (
    <div>
      <h2 className="mono-caps text-mute">{title}</h2>
      {children}
    </div>
  )
}

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-line bg-surface pt-section">
      <div className="page-container">
        <div className="grid gap-12 md:grid-cols-3 lg:gap-16">
          <Column title={footer.columns.nav}>
            <ul className="mt-3">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a className={LINK} {...anchorProps(item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title={footer.columns.services}>
            <ul className="mt-3">
              {site.services.items.map((service) => (
                <li key={service.id}>
                  <a className={LINK} {...anchorProps('layanan')}>
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </Column>

          <Column title={footer.columns.contact}>
            <ul className="mt-3">
              <li>
                <a className={LINK} href={waLink()} target="_blank" rel="noopener noreferrer">
                  {contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a className={LINK} href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
                  {contact.instagramDisplay}
                </a>
              </li>
              <li>
                <a className={LINK} href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </li>
              <li className="pt-3 text-small text-mute">{contact.address}</li>
            </ul>
          </Column>
        </div>

        <div className="@container mt-20 overflow-clip lg:mt-28">
          <WordReveal
            as="p"
            text={footer.wordmark}
            split="chars"
            viewport={{ once: true, amount: 0.3 }}
            className="font-display text-[22cqw] font-light leading-[0.8] text-bone/90 lg:whitespace-nowrap lg:text-[16.7cqw] lg:tracking-[-0.035em]"
          />
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono-caps text-mute">{footer.copyright(YEAR)}</p>
          <a
            className="mono-caps inline-flex min-h-11 items-center text-bone transition-[color,opacity] duration-tap ease-soft active:opacity-75 pointer-fine:hover:text-brass"
            {...anchorProps('top')}
          >
            {footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
