import { Link } from 'react-router'
import { LegalPage } from '../../components/ui/LegalPage'
import { company } from '../../data/site'
import { useTitle } from '../../lib/useTitle'

// Draft wording for review: have it checked against AIDMA UK's actual data practices before launch.
export default function Privacy() {
  useTitle('Privacy Policy')
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="How AIDMA UK collects, uses and protects the information you share with us."
      updated="[DD Month YYYY]"
      sections={[
        {
          id: 'who-we-are',
          title: 'Who we are',
          body: (
            <p>
              {company.name} ({company.companyNumber}) is the controller of personal information collected through this website. You can contact us at {company.email} or by post at {company.addressLines.join(', ')}.
            </p>
          ),
        },
        {
          id: 'what-we-collect',
          title: 'Information we collect',
          body: (
            <>
              <p>We collect information you give us when you:</p>
              <ul>
                <li>send a general or product enquiry through our forms;</li>
                <li>request samples, quotes or certificates;</li>
                <li>email or call us.</li>
              </ul>
              <p>This may include your name, company, job title, email address, telephone number, delivery country and any files you attach. We also collect limited technical information automatically, described in our <Link to="/cookie-policy">Cookie Policy</Link>.</p>
            </>
          ),
        },
        {
          id: 'how-we-use',
          title: 'How we use it',
          body: (
            <ul>
              <li>To respond to your enquiry and prepare quotes and samples (legitimate interests / steps before a contract).</li>
              <li>To supply products and manage orders (contract).</li>
              <li>To meet legal and accounting obligations (legal obligation).</li>
              <li>To improve our website, where you have consented to analytics cookies (consent).</li>
            </ul>
          ),
        },
        {
          id: 'sharing',
          title: 'Who we share it with',
          body: (
            <p>
              We share information only where needed: with the manufacturing facilities and partners producing your order, with logistics providers delivering it, and with service providers who host our website and email. We do not sell personal information.
            </p>
          ),
        },
        {
          id: 'transfers',
          title: 'International transfers',
          body: <p>Some partners are outside the UK. Where information is transferred, we use appropriate safeguards such as the UK International Data Transfer Agreement.</p>,
        },
        {
          id: 'retention',
          title: 'How long we keep it',
          body: <p>Enquiries are kept for [24 months] unless they lead to an order; order records are kept for [6 years] to meet legal requirements.</p>,
        },
        {
          id: 'rights',
          title: 'Your rights',
          body: (
            <p>
              Under UK GDPR you can ask to access, correct or delete your information, object to or restrict its use, and withdraw consent at any time. You can also complain to the Information Commissioner’s Office (ico.org.uk). Contact us at {company.email} to make a request.
            </p>
          ),
        },
        {
          id: 'changes',
          title: 'Changes to this policy',
          body: <p>We may update this policy from time to time. The date at the side shows when it last changed.</p>,
        },
      ]}
    />
  )
}
