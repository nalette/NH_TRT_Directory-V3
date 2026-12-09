import Layout from '../components/Layout';
import Link from 'next/link';

export default function Home() {
  return (
    <Layout>
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4">TRT Clinics in New Hampshire</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          Directory of physical testosterone replacement therapy (TRT) clinics in New Hampshire. Most also offer peptide therapy and ED / sexual health treatment. Ranked on service depth, credentials, and transparency.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/clinics" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium">Browse TRT Clinics</Link>
          <Link href="/peptides" className="border px-6 py-3 rounded-lg font-medium">Peptide Therapy</Link>
          <Link href="/how-we-rank" className="border px-6 py-3 rounded-lg font-medium">How We Rank</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="bg-white p-6 rounded-lg border">
          <h2 className="font-semibold mb-2">Physical Locations Only</h2>
          <p className="text-sm text-slate-600">Confirmed NH addresses. No pure telehealth or mailbox listings.</p>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <h2 className="font-semibold mb-2">TRT + Peptides + ED</h2>
          <p className="text-sm text-slate-600">Primary focus on TRT. Peptide therapy and sexual health noted where offered.</p>
        </div>
        <div className="bg-white p-6 rounded-lg border">
          <h2 className="font-semibold mb-2">Southern NH Strength</h2>
          <p className="text-sm text-slate-600">Nashua, Bedford, Manchester, Salem, and Concord have the highest concentration.</p>
        </div>
      </section>
    </Layout>
  );
}