import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, ListChecks, Sparkles, UserCheck } from 'lucide-react';
import Seo from '../components/Seo';
import Button from '../components/Button';
import JourneySteps from '../components/JourneySteps';
import { RoleApplyModal, getRoleMetaItems } from '../components/CareersCarousels';
import { CAREER_TRACKS } from '../data/careerTracks';
import { ROLE_DETAILS } from '../data/roleDetails';
import NotFoundPage from './NotFoundPage';

const ROLES = CAREER_TRACKS.flatMap((track) => track.roles);
const STEPS = [
  { title: 'Apply', text: 'Fill the form and attach your resume.' },
  { title: 'Review', text: 'We go through your skills and work.' },
  { title: 'Talk with us', text: 'A short chat about the role.' },
  { title: 'Start', text: 'Join a real project.' }
];

export default function RoleDetailPage() {
  const { id } = useParams();
  const [applying, setApplying] = useState(false);
  const close = useCallback(() => setApplying(false), []);
  const role = ROLES.find((r) => r.id === id);
  const details = ROLE_DETAILS[id];

  if (!role || !details) return <NotFoundPage />;

  const name = `${role.title} ${role.kind}`;
  const lists = [
    { title: 'What you will do', Icon: ListChecks, items: details.tasks },
    { title: 'Who can apply', Icon: UserCheck, items: details.needs }
  ];

  return (
    <div className="route-fade role-full">
      <Seo title={`${name} | Careers | Pydinfinity Solutions LLP`} description={details.about} canonicalPath={`/careers/role/${role.id}`} />

      <section className="band band--navy role-full__hero">
        <div className="container">
          <Link to={`/careers?type=${role.kind}#openings`} className="back-link role-full__back">
            <ArrowLeft size={18} /> Back to careers
          </Link>
          <span className="role-full__badge">{role.kind}</span>
          <h1>{name}</h1>
          <p>{details.about}</p>
          <Button variant="primary" onClick={() => setApplying(true)}>Apply now</Button>

          <dl className="role-full__meta">
            {getRoleMetaItems(role)
              .filter((item) => item.label !== 'Skills')
              .map(({ Icon, label, text }) => (
                <div key={label}>
                  <Icon size={22} />
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
          </dl>
        </div>
      </section>

      <section className="band band--soft">
        <div className="container role-full__body">
          <article className="role-full__card">
            <h2><Sparkles size={22} /> Required skills</h2>
            <ul className="role-full__skills">
              {details.skills.map((s) => <li key={s}><Check size={18} strokeWidth={3} />{s}</li>)}
            </ul>
          </article>

          <div className="role-full__cols">
            {lists.map(({ title, Icon, items }) => (
              <article key={title} className="role-full__card">
                <h2><Icon size={22} /> {title}</h2>
                <ul className="role-full__list">
                  {items.map((item) => <li key={item}><Check size={18} strokeWidth={3} />{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--white">
        <div className="container">
          <div className="section-header">
            <h2>What happens after you apply</h2>
          </div>
          <div className="role-full__steps">
            <JourneySteps steps={STEPS} />
          </div>
          <div className="role-full__cta">
            <Button variant="primary" onClick={() => setApplying(true)}>Apply for this role</Button>
          </div>
        </div>
      </section>

      <RoleApplyModal role={applying ? role : null} onClose={close} />
    </div>
  );
}
