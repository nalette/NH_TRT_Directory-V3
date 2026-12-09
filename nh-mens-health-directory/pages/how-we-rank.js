import Layout from '../components/Layout';

export default function HowWeRank() {
  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-6">How We Rank TRT Clinics</h1>
      <p className="mb-4 text-slate-700">
        Clinics are scored out of 100 on publicly available information. Primary weight is on TRT and hormone optimization depth. ED / sexual health services are noted and can influence related scoring but do not override the TRT focus. Only physical New Hampshire locations with confirmed addresses are included. Paid placement does not affect scores.
      </p>

      <div className="bg-white border rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Scoring Categories</h2>
        <ul className="space-y-2 text-sm">
          <li><strong>TRT & hormone service depth</strong> — Primary factor</li>
          <li><strong>Published credentials</strong> — Provider qualifications and team transparency</li>
          <li><strong>Lab monitoring</strong> — Stated approach to testing and follow-up</li>
          <li><strong>Pricing transparency</strong> — Posted costs or membership details</li>
          <li><strong>Reviews & reputation</strong> — Public signals where available</li>
          <li><strong>Access & location</strong> — Confirmed physical NH presence</li>
          <li><strong>Related services (ED, peptides, etc.)</strong> — Secondary</li>
        </ul>
        <p className="mt-4 text-sm text-slate-600">Scores are provisional. Review volume and founding years are still being added and currently treated as neutral.</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm">
        <strong>Disclosure:</strong> The operator of this directory also operates a TRT clinic in New Hampshire. All clinics are evaluated against the same published criteria.
      </div>
    </Layout>
  );
}