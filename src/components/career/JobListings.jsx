import { JOBS } from '../../data/jobs';
import './JobListings.css';

export default function JobListings() {
  return (
    <section className="job-listings">
      <div className="container">
        <span className="eyebrow">Open Positions ({JOBS.length})</span>
        <ul className="job-listings__list">
          {JOBS.map((job) => (
            <li key={job.title}>
              <div className="job-listings__info">
                <h3>{job.title}</h3>
                <div className="job-listings__badges">
                  <span className="job-listings__badge">{job.type}</span>
                  {job.remote && <span className="job-listings__badge">Remote</span>}
                </div>
              </div>
              <a
                className="btn btn-outline job-listings__apply"
                href={`mailto:hello@himontsp.com?subject=Application:%20${encodeURIComponent(job.title)}`}
              >
                Apply
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
