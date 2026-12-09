import Layout from '../components/Layout';
import { clinics } from '../data/clinics';

export default function Concord() {
  const local = clinics.filter(c => c.city === 'Concord');

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-4">TRT Clinics in Concord, NH</h1>
      <p className="mb-6 text-slate-700">
        Concord has a GameDay Men’s Health location planned to open in January.
      </p>
      <div className="space-y-4">
        {local.map((c) => (
          <div key={c.id} className="bg-white border rounded-lg p-5">
            <h2 className="font-semibold">{c.name}</h2>
            <p className="text-sm text-slate-600">{c.address}</p>
            <p className="text-sm mt-1">{c.services.join(' · ')}</p>
            <p className="text-xs text-slate-500 mt-1">Score: {c.score}/100 · {c.note}</p>
            {c.opening && <p className="text-xs font-medium text-amber-700 mt-1">Opening: {c.opening}</p>}
          </div>
        ))}
      </div>
    </Layout>
  );
}
