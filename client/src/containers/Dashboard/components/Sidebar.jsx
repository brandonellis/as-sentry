import { useMemo } from 'react';
import PropTypes from 'prop-types';
import { Typography, Spin, Badge, Select } from 'antd';
import { useQuery } from '@tanstack/react-query';
import { SafetyCertificateOutlined } from '@ant-design/icons';
import {
  ANALYSIS_STATUS_LABELS,
  ANALYSIS_STATUS_COLORS,
  STATUS_FILTER_OPTIONS,
  DEFAULT_TRIAL_NCT_ID,
} from '@/constants/dashboard.constants';
import { fetchTrials } from '@/services/trials.api';

const { Title } = Typography;

function Sidebar({ patients, allPatients, loading, selectedId, statusFilter, selectedTrialNctId, onSelect, onFilterChange, onTrialChange }) {
  const { data: trials = [], isLoading: trialsLoading } = useQuery({
    queryKey: ['trials'],
    queryFn: fetchTrials,
    staleTime: 1000 * 60 * 60,
  });

  const extractDrug = (title) => {
    const match = title.match(/\b([A-Z]{2,}-\d{2,})\b/);
    return match ? match[1] : null;
  };

  const formatPhase = (phases) =>
    (phases || []).map((p) => p.replace('PHASE', 'Phase ')).join(' / ');

  const trialOptions = useMemo(() => trials.map((t) => {
    const drug = extractDrug(t.title);
    const shortLabel = drug
      ? `${drug} · ${formatPhase(t.phases)}`
      : `${t.nct_id} · ${formatPhase(t.phases)}`;

    return {
      value: t.nct_id,
      selectedLabel: shortLabel,
      label: (
        <div className="dashboard__trial-option">
          <div className="dashboard__trial-option-title">{drug || t.nct_id} &mdash; {t.sponsor}</div>
          <div className="dashboard__trial-option-meta">
            {formatPhase(t.phases)} &middot; {t.nct_id}
          </div>
        </div>
      ),
    };
  }), [trials]);

  const counts = useMemo(() => {
    const c = { all: allPatients.length };
    allPatients.forEach((p) => {
      c[p.ai_analysis_status] = (c[p.ai_analysis_status] || 0) + 1;
    });
    return c;
  }, [allPatients]);

  return (
    <div className="dashboard__sidebar">
      <div className="dashboard__brand">
        <div className="dashboard__brand-row">
          <div className="dashboard__brand-icon">
            <SafetyCertificateOutlined />
          </div>
          <Title level={4} className="dashboard__header-title">AS-Sentry</Title>
        </div>
        <Select
          className="dashboard__trial-select"
          placeholder="Select a trial..."
          value={selectedTrialNctId || DEFAULT_TRIAL_NCT_ID}
          onChange={(nctId) => {
            const trial = trials.find((t) => t.nct_id === nctId);
            onTrialChange(nctId, trial);
          }}
          loading={trialsLoading}
          options={trialOptions}
          optionLabelProp="selectedLabel"
          popupMatchSelectWidth={420}
          size="small"
        />
      </div>

      <div className="dashboard__filter-tabs">
        {STATUS_FILTER_OPTIONS.map((opt) => {
          const isActive = statusFilter === opt.value;
          const activeClass = isActive
            ? ` dashboard__filter-pill--active${opt.value !== 'all' ? `-${opt.value}` : ''}`
            : '';

          return (
          <button
            key={opt.value}
            type="button"
            className={`dashboard__filter-pill${activeClass}`}
            onClick={() => onFilterChange(opt.value)}
          >
            {opt.label}
            <span className="dashboard__filter-count">{counts[opt.value] || 0}</span>
          </button>
          );
        })}
      </div>

      <div className="dashboard__patient-list">
        {loading ? (
          <div className="dashboard__empty-list">
            <Spin />
          </div>
        ) : patients.length === 0 ? (
          <div className="dashboard__empty-list">
            No patients in this category
          </div>
        ) : (
          patients.map((patient) => (
            <div
              key={patient.id}
              className={`dashboard__patient-item${
                selectedId === patient.id ? ' dashboard__patient-item--active' : ''
              }`}
              onClick={() => onSelect(patient.id)}
            >
              <div className="dashboard__patient-id">{patient.patient_identifier}</div>
              <Badge
                {...(ANALYSIS_STATUS_COLORS[patient.ai_analysis_status] === 'purple'
                  ? { color: 'purple' }
                  : { status: ANALYSIS_STATUS_COLORS[patient.ai_analysis_status] }
                )}
                text={ANALYSIS_STATUS_LABELS[patient.ai_analysis_status]}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

Sidebar.propTypes = {
  patients: PropTypes.array.isRequired,
  allPatients: PropTypes.array.isRequired,
  loading: PropTypes.bool.isRequired,
  selectedId: PropTypes.number,
  statusFilter: PropTypes.string.isRequired,
  selectedTrialNctId: PropTypes.string,
  onSelect: PropTypes.func.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onTrialChange: PropTypes.func.isRequired,
};

export default Sidebar;
