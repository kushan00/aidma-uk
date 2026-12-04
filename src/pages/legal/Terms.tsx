import { LegalPage } from '../../components/ui/LegalPage'
import { company } from '../../data/site'
import { useTitle } from '../../lib/useTitle'

// Draft website terms for review by AIDMA UK's advisers. Sales terms for orders are separate.
export default function Terms() {
  useTitle('Terms & Conditions')
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      intro="The terms that apply when you use this website."
      updated="[DD Month YYYY]"
      sections={[
        {
          id: 'about',
          title: 'About these terms',
          body: <p>This website is operated by {company.name}, registered in England and Wales ({company.companyNumber}). By using the site you accept these terms. Orders for products are governed by our separate terms of sale, provided with each quotation.</p>,
        },
        {
          id: 'using-the-site',
          title: 'Using the site',
          body: (
            <ul>
              <li>You may view and print pages for your own business use.</li>
              <li>You must not misuse the site, attempt to gain unauthorised access, or introduce malicious code.</li>
              <li>We may change, suspend or withdraw the site at any time.</li>
            </ul>
          ),
        },
        {
          id: 'content',
          title: 'Content and accuracy',
          body: <p>Product descriptions, images and specifications are for general information. Colours and finishes vary between screens and materials, so please rely on physical samples and confirmed specifications before ordering.</p>,
        },
        {
          id: 'ip',
          title: 'Intellectual property',
          body: <p>The AIDMA name, logo, text, images and design of this site belong to {company.name} or its licensors. Brand names and logos shown in examples belong to their owners and are used for illustration only.</p>,
        },
        {
          id: 'certificates',
          title: 'Certificates and documents',
          body: <p>Certificates published on this site are shared for information. Validity should be confirmed with the issuing organisation. Documents marked as available on request are shared only with authorised parties.</p>,
        },
        {
          id: 'liability',
          title: 'Liability',
          body: <p>Nothing in these terms limits liability that cannot be limited by law. Otherwise, we are not liable for any loss arising from use of, or reliance on, this website.</p>,
        },
        {
          id: 'law',
          title: 'Governing law',
          body: <p>These terms are governed by the law of England and Wales, and the courts of England and Wales have exclusive jurisdiction.</p>,
        },
      ]}
    />
  )
}
