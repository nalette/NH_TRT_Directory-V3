import Layout from '../components/Layout';
import { clinics } from '../data/clinics';

export default function Salem() {
  const local = clinics.filter(c => c.city === 'Salem');

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-4">TRT Clinics in Salem, NH</h1>
      <p className="mb-6 text-slate-700">
        Salem has multiple physical TRT clinics, most of which also offer peptide therapy and ED treatment.
      </p>
      <div className="space-y-4">
        {local.map((c) => (
          <div key={c.id} className="bg-white border rounded-lg p-5">
            <h2 className="font-semibold">{c.name}</h2>
            <p className="text-sm text-slate-600">{c.address}</p>
            <p className="text-sm mt-1">{c.services.join(' · ')}</p>
            <p className="text-xs text-slate-500 mt-1">Score: {c.score}/100 · {c.note}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
}
