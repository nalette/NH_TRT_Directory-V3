import Layout from '../components/Layout';
import { clinics } from '../data/clinics';

export default function Bedford() {
  const local = clinics.filter(c => c.city === 'Bedford');

  return (
    <Layout>
      <h1 className="text-3xl font-bold mb-4">TRT Clinics in Bedford, NH</h1>
      <p className="mb-6 text-slate-700">
        Bedford has two of the highest-scoring physical TRT clinics in the state.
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
