import type {SETTINGS_QUERY_RESULT} from '@/sanity/types'

export function Footer({settings}: {settings: NonNullable<SETTINGS_QUERY_RESULT>}) {
  return (
    <footer className="on-paint bg-plum-deep py-12 text-white">
      <div className="wrap flex flex-wrap justify-between gap-x-16 gap-y-8">
        <div>
          <p className="font-bold">{settings.agentName}</p>
          {settings.brokerage && <p>{settings.brokerage}</p>}
          {settings.licenseNumber && <p>{settings.licenseNumber}</p>}
        </div>
        {settings.legalNote && <p className="max-w-md text-base">{settings.legalNote}</p>}
        {settings.socialLinks && settings.socialLinks.length > 0 && (
          <ul className="space-y-1">
            {settings.socialLinks.map((social) => (
              <li key={social._key}>
                <a href={social.url} target="_blank" rel="noreferrer" className="link inline-block py-1">
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  )
}
