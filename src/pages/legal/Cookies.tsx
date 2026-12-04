import { LegalPage } from '../../components/ui/LegalPage'
import { company } from '../../data/site'
import { useTitle } from '../../lib/useTitle'

const cookies = [
  ['aidma-cookie-choice', 'Essential', 'Remembers your cookie choice', '12 months (local storage)'],
  ['aidma-intro-seen', 'Essential', 'Shows the opening animation once per visit', 'Session'],
  ['[_ga, _ga_*]', 'Analytics', '[Google Analytics: anonymous usage statistics, only with consent]', '[Up to 2 years]'],
  ['[Google Maps]', 'Third party', 'Set by the embedded map on the Contact page', 'Set by Google'],
]

// Draft wording for review: update the table once analytics tools are chosen.
export default function Cookies() {
  useTitle('Cookie Policy')
  return (
    <LegalPage
      eyebrow="Legal"
      title="Cookie Policy"
      intro="What cookies and similar technologies this website uses, and how you can control them."
      updated="[DD Month YYYY]"
      sections={[
        {
          id: 'what-are-cookies',
          title: 'What cookies are',
          body: <p>Cookies are small text files stored on your device by websites you visit. Similar technologies, such as local storage, work in the same way. They help a site work properly and show how it is used.</p>,
        },
        {
          id: 'cookies-we-use',
          title: 'Cookies we use',
          body: (
            <div className="not-prose overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-gold text-[12px] uppercase tracking-[0.14em] text-muted">
                    <th className="py-3 pr-4 font-normal">Name</th>
                    <th className="py-3 pr-4 font-normal">Type</th>
                    <th className="py-3 pr-4 font-normal">Purpose</th>
                    <th className="py-3 font-normal">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {cookies.map((row) => (
                    <tr key={row[0]} className="border-b border-gold-soft align-top text-body">
                      {row.map((cell, i) => (
                        <td key={i} className={`py-3 ${i < 3 ? 'pr-4' : ''} ${i === 0 ? 'font-medium text-ink' : ''}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ),
        },
        {
          id: 'your-choices',
          title: 'Your choices',
          body: (
            <>
              <p>When you first visit, we ask whether you accept analytics cookies. Essential cookies are always on because the site needs them.</p>
              <p>You can change your mind at any time by clearing this site’s data in your browser settings, which will show the cookie notice again. You can also block cookies in your browser, although some parts of the site may not work as intended.</p>
            </>
          ),
        },
        {
          id: 'contact',
          title: 'Contact',
          body: <p>Questions about cookies? Email {company.email}.</p>,
        },
      ]}
    />
  )
}
