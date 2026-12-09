import Layout from '../components/Layout';

export default function About() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">About This Directory</h1>
      <div className="prose max-w-none">
        <p>
          This is a directory of testosterone replacement therapy (TRT) and hormone optimization clinics with physical locations in New Hampshire. The primary focus is clinics that regularly provide TRT. Related services (sexual health, peptides, weight management) are noted but secondary.
        </p>
        <p>
          Pure telehealth brands and listings that appear to be mailboxes or non-physical offices are excluded. Research is based on publicly available information verified against clinic websites.
        </p>
        <h2>Geographic Scope</h2>
        <p>
          New Hampshire only. Strongest coverage is in the southern corridor (Nashua, Bedford, Manchester, Salem, Concord). Other areas have fewer dedicated physical TRT clinics.
        </p>
        <h2>Disclosure</h2>
        <p>
          The operator of this directory also operates a TRT / men’s health clinic in New Hampshire (GameDay Men’s Health). Ranking criteria are published openly and applied consistently.
        </p>
      </div>
    </Layout>
  );
}