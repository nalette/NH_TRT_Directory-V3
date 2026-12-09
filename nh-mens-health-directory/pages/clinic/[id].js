import Layout from '../../components/Layout';
import { clinics } from '../../data/clinics';
import { useRouter } from 'next/router';
import Head from 'next/head';

export default function ClinicProfile() {
  const router = useRouter();
  const { id } = router.query;
  const clinic = clinics.find(c => c.id === id);

  if (!clinic) {
    return (
      <Layout>
        <p>Clinic not found.</p>
      </Layout>
    );
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "name": clinic.name,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": clinic.address,
      "addressLocality": clinic.city,
      "addressRegion": "NH",
      "addressCountry": "US"
    },
    "url": clinic.website,
    "medicalSpecialty": "Endocrinology",
    "availableService": clinic.services.map(s => ({
      "@type": "MedicalProcedure",
      "name": s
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
      <h1 className="text-3xl font-bold mb-2">{clinic.name}</h1>
      <p className="text-slate-600 mb-4">{clinic.city} · Score {clinic.score}/100</p>
      <p className="mb-4">{clinic.address}</p>
      {clinic.opening && (
        <p className="text-amber-700 font-medium mb-4">Planned opening: {clinic.opening}</p>
      )}
      <div className="bg-white border rounded-lg p-5 mb-4">
        <h2 className="font-semibold mb-2">Services</h2>
        <p>{clinic.services.join(' · ')}</p>
        {clinic.note && <p className="text-sm text-slate-600 mt-2">{clinic.note}</p>}
      </div>
      {clinic.website && (
        <a href={clinic.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
          Visit website
        </a>
      )}
    </Layout>
  );
}