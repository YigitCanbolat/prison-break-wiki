// pages/CastDetail.jsx
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { LoadingState, ErrorState } from '../components/States';

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '');
}

export default function CastDetail() {
  const { id } = useParams();
  const [person, setPerson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.getPerson(id)
      .then(setPerson)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="pt-24"><LoadingState message="PULLING RECORDS..." /></div>;
  if (error) return <div className="pt-24"><ErrorState message={error} /></div>;
  if (!person) return null;

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4">

        <Link to="/cast" className="inline-flex items-center gap-2 font-mono text-xs text-prison-fog hover:text-prison-gold transition-colors mb-8 tracking-wider">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
          BACK TO CAST
        </Link>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Photo */}
          <div>
            {person.image?.original ? (
              <img
                src={person.image.original}
                alt={person.name}
                className="w-full object-cover border border-prison-steel"
              />
            ) : (
              <div className="aspect-[3/4] bg-prison-gray border border-prison-steel flex items-center justify-center">
                <svg className="w-20 h-20 text-prison-bar" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="md:col-span-2">
            <p className="font-mono text-xs text-prison-gold tracking-widest mb-2">ACTOR</p>
            <h1 className="font-display text-5xl tracking-wider text-prison-cream mb-2">{person.name}</h1>
            <div className="w-12 h-0.5 bg-prison-gold mb-6" />

            <div className="space-y-3 mb-8">
              {[
                { label: 'Birthday', value: person.birthday || 'N/A' },
                { label: 'Birthplace', value: person.birthplace || 'N/A' },
                { label: 'Gender', value: person.gender || 'N/A' },
              ].map(item => (
                <div key={item.label} className="flex gap-4 border-b border-prison-steel/30 pb-3">
                  <span className="font-mono text-xs text-prison-fog w-24 shrink-0 pt-1 uppercase tracking-wider">{item.label}</span>
                  <span className="font-body text-prison-cream">{item.value}</span>
                </div>
              ))}
            </div>

            {person.summary && (
              <div>
                <p className="font-mono text-xs text-prison-fog tracking-widest mb-3">BIOGRAPHY</p>
                <p className="font-body text-lg text-prison-fog leading-relaxed">
                  {stripHtml(person.summary)}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
