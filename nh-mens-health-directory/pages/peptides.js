import Layout from '../components/Layout';
import { clinics } from '../data/clinics';

export default function Peptides() {
  const withPeptides = clinics.filter(c => 
    c.services.some(s => s.toLowerCase().includes('peptide'))
  );

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-4">Peptide Therapy at NH TRT Clinics</h1>
      <p className="mb-6 text-slate-700">
        Many dedicated TRT clinics in New Hampshire also offer peptide therapy. This page highlights physical locations that list peptides among their services. Primary ranking remains TRT-focused.
      </p>

      <div className="space-y-4">
        {withPeptides.map((c) => (
          <div key={c.id} className="bg-white border rounded-lg p-5">
            <div className="flex justify-between">
              <div>
                <h2 className="font-semibold text-lg">{c.name}</h2>
                <p className="text-sm text-slate-600">{c.city} · {c.address}</p>
                <p className="text-sm mt-1">{c.services.join(' · ')}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{c.score}</div>
                <div className="text-xs text-slate-500">/ 100</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-slate-500">
        Peptide availability is based on publicly stated services. Confirm current offerings directly with the clinic.
      </p>
    </Layout>
  );
}
