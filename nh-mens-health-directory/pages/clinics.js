import Layout from '../components/Layout';
import Link from 'next/link';
import { clinics } from '../data/clinics';
import Head from 'next/head';

export default function Clinics() {
  const sorted = [...clinics].sort((a, b) => (b.score || 0) - (a.score || 0));

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "TRT Clinics in New Hampshire",
    "itemListElement": sorted.map((c, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "MedicalClinic",
        "name": c.name,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": c.city,
          "addressRegion": "NH"
        }
      }
    }))
  };

  return (
    <Layout>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </Head>
      <h1 className="text-3xl font-bold mb-2">TRT Clinics in New Hampshire</h1>
      <p className="text-slate-600 mb-6">
        Physical locations only with confirmed addresses. Primary focus on testosterone replacement therapy (TRT). Most also offer peptide therapy and ED / sexual health treatment. Provisional scores.
      </p>

      <div className="space-y-4">
        {sorted.map((c) => (
          <div key={c.id} className="bg-white border rounded-lg p-5 flex justify-between items-start">
            <div>
              <Link href={`/clinic/${c.id}`} className="font-semibold text-lg hover:underline">{c.name}</Link>
              <p className="text-sm text-slate-600">{c.city} · {c.address}</p>
              <p className="text-sm mt-1">{c.services.join(' · ')}</p>
              {c.note && <p className="text-xs text-slate-500 mt-1">{c.note}</p>}
              {c.opening && <p className="text-xs font-medium text-amber-700 mt-1">Opening: {c.opening}</p>}
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{c.score}</div>
              <div className="text-xs text-slate-500">/ 100</div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-slate-500">
        8 dedicated physical TRT clinics. Scores provisional. Med-spa locations where TRT is secondary are excluded from the main list. Concord location planned for January opening.
      </p>
    </Layout>
  );
}