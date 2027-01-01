import {
  siCloudflare, siDjango, siDocker, siFigma, siGit, siGoogleads, siGoogleanalytics, siGooglecloud, siHubspot,
  siJavascript, siMeta, siMysql, siN8n, siNodedotjs, siPostgresql, siPython, siReact, siShopify, siSpringboot,
  siWhatsapp, siWoocommerce, siWordpress, siZoho
} from 'simple-icons';

const BUILD = [siReact, siNodedotjs, siPython, siDjango, siSpringboot, siJavascript, siMysql, siPostgresql, siDocker, siGooglecloud, siCloudflare, siGit];
const GROW = [siWordpress, siShopify, siWoocommerce, siGoogleads, siGoogleanalytics, siMeta, siWhatsapp, siHubspot, siZoho, siN8n, siFigma];

function Logo({ icon }) {
  return (
    <li className="logo-pill">
      <svg viewBox="0 0 24 24" width="28" height="28" fill={`#${icon.hex}`} aria-hidden="true">
        <path d={icon.path} />
      </svg>
      <span>{icon.title}</span>
    </li>
  );
}

// Each row holds the list twice so the loop has no visible seam
function Row({ icons, reverse }) {
  return (
    <div className={`logo-row${reverse ? ' logo-row--reverse' : ''}`}>
      {[false, true].map((copy) => (
        <ul key={String(copy)} className="logo-row__set" aria-hidden={copy || undefined}>
          {icons.map((icon) => <Logo key={icon.slug} icon={icon} />)}
        </ul>
      ))}
    </div>
  );
}

export default function TechArcRibbon() {
  return (
    <div className="logo-marquee" aria-label="Technologies we work with">
      <Row icons={BUILD} />
      <Row icons={GROW} reverse />
    </div>
  );
}
