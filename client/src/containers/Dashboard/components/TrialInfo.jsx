import PropTypes from 'prop-types';
import { LinkOutlined } from '@ant-design/icons';

function TrialInfo({ trial }) {
  return (
    <div className="dashboard__trial-info">
      <div className="dashboard__trial-details">
        <div className="dashboard__trial-title">{trial.title}</div>
        <div className="dashboard__trial-meta">
          {trial.nct_id} &middot; {(trial.phases || []).join(' / ')} &middot; {trial.status} &middot; {trial.sponsor}
        </div>
      </div>
      <a
        href={trial.url}
        target="_blank"
        rel="noopener noreferrer"
        className="dashboard__trial-link"
      >
        <LinkOutlined /> View on ClinicalTrials.gov
      </a>
    </div>
  );
}

TrialInfo.propTypes = {
  trial: PropTypes.shape({
    nct_id: PropTypes.string,
    title: PropTypes.string,
    status: PropTypes.string,
    phases: PropTypes.array,
    sponsor: PropTypes.string,
    url: PropTypes.string,
  }).isRequired,
};

export default TrialInfo;
