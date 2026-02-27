import { useReducer, useCallback, useMemo } from 'react';
import PropTypes from 'prop-types';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Typography,
  Button,
  Tag,
  Card,
  Spin,
  Empty,
  Alert,
  Badge,
  Segmented,
} from 'antd';
import {
  CheckCircleFilled,
  CloseCircleFilled,
  ExperimentOutlined,
  LinkOutlined,
  SafetyCertificateOutlined,
  WarningFilled,
} from '@ant-design/icons';
import { fetchPatients, analyzePatient, approvePatient } from '@/services/patients.api';
import {
  ANALYSIS_STATUS,
  ANALYSIS_STATUS_LABELS,
  ANALYSIS_STATUS_COLORS,
} from '@/constants/dashboard.constants';
import {
  dashboardReducer,
  initialDashboardState,
  DASHBOARD_ACTIONS,
} from '@/reducers/dashboard.reducer';

const { Title, Text } = Typography;

function Dashboard() {
  const queryClient = useQueryClient();
  const [state, dispatch] = useReducer(dashboardReducer, initialDashboardState);

  const { data: patients = [], isLoading } = useQuery({
    queryKey: ['patients'],
    queryFn: fetchPatients,
  });

  const selectedPatient = patients.find((p) => p.id === state.selectedPatientId);

  const handleSelectPatient = useCallback((id) => {
    dispatch({ type: DASHBOARD_ACTIONS.SELECT_PATIENT, payload: id });
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!state.selectedPatientId) return;
    dispatch({ type: DASHBOARD_ACTIONS.ANALYSIS_START });

    try {
      const result = await analyzePatient(state.selectedPatientId);
      dispatch({ type: DASHBOARD_ACTIONS.ANALYSIS_SUCCESS, payload: result.analysis });
      queryClient.invalidateQueries({ queryKey: ['patients'] });
    } catch (err) {
      dispatch({ type: DASHBOARD_ACTIONS.ANALYSIS_ERROR, payload: err.message });
    }
  }, [state.selectedPatientId, queryClient]);

  const handleApprove = useCallback(async () => {
    if (!state.selectedPatientId) return;
    dispatch({ type: DASHBOARD_ACTIONS.APPROVE_START });

    try {
      await approvePatient(state.selectedPatientId);
      dispatch({ type: DASHBOARD_ACTIONS.APPROVE_SUCCESS });
      queryClient.invalidateQueries({ queryKey: ['patients'] });
    } catch (err) {
      dispatch({ type: DASHBOARD_ACTIONS.APPROVE_ERROR, payload: err.message });
    }
  }, [state.selectedPatientId, queryClient]);

  const analysisData = state.analysisResult || selectedPatient?.ai_reasoning_json;

  const filteredPatients = useMemo(() => {
    if (state.statusFilter === 'all') return patients;
    return patients.filter((p) => p.ai_analysis_status === state.statusFilter);
  }, [patients, state.statusFilter]);

  const handleFilterChange = useCallback((value) => {
    dispatch({ type: DASHBOARD_ACTIONS.SET_STATUS_FILTER, payload: value });
  }, []);

  return (
    <div className="dashboard">
      <Sidebar
        patients={filteredPatients}
        allPatients={patients}
        loading={isLoading}
        selectedId={state.selectedPatientId}
        statusFilter={state.statusFilter}
        onSelect={handleSelectPatient}
        onFilterChange={handleFilterChange}
      />
      <div className="dashboard__main">
        <Header patient={selectedPatient} />
        <div className="dashboard__content">
          {!selectedPatient ? (
            <div className="dashboard__empty">
              <Empty description="Select a patient to begin screening" />
            </div>
          ) : (
            <>
              {state.error && (
                <Alert
                  message="Error"
                  description={state.error}
                  type="error"
                  closable
                  onClose={() => dispatch({ type: DASHBOARD_ACTIONS.CLEAR_ERROR })}
                  style={{ marginBottom: 16 }}
                />
              )}
              <NotesCard notes={selectedPatient.medical_notes} />
              <AnalysisPanel
                patient={selectedPatient}
                analysis={analysisData}
                analyzing={state.analyzing}
                approving={state.approving}
                onAnalyze={handleAnalyze}
                onApprove={handleApprove}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const STATUS_FILTER_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: ANALYSIS_STATUS.PENDING },
  { label: 'Eligible', value: ANALYSIS_STATUS.ELIGIBLE },
  { label: 'Ineligible', value: ANALYSIS_STATUS.INELIGIBLE },
];

function Sidebar({ patients, allPatients, loading, selectedId, statusFilter, onSelect, onFilterChange }) {
  const counts = useMemo(() => {
    const c = { all: allPatients.length };
    allPatients.forEach((p) => {
      c[p.ai_analysis_status] = (c[p.ai_analysis_status] || 0) + 1;
    });
    return c;
  }, [allPatients]);

  return (
    <div className="dashboard__sidebar">
      <div className="dashboard__sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <SafetyCertificateOutlined style={{ fontSize: 18, color: '#1677ff' }} />
          <Title level={4} style={{ margin: 0 }}>AS-Sentry</Title>
        </div>
        <Text type="secondary" style={{ fontSize: 12 }}>
          GTX-102 Phase 3 Trial Screening
        </Text>
      </div>
      <div className="dashboard__filter-tabs">
        <Segmented
          block
          size="small"
          value={statusFilter}
          onChange={onFilterChange}
          options={STATUS_FILTER_OPTIONS.map((opt) => ({
            ...opt,
            label: (
              <span>
                {opt.label}
                <span className="dashboard__filter-count">{counts[opt.value] || 0}</span>
              </span>
            ),
          }))}
        />
      </div>
      <div className="dashboard__patient-list">
        {loading ? (
          <div style={{ textAlign: 'center', padding: 32 }}>
            <Spin />
          </div>
        ) : patients.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 32 }}>
            <Text type="secondary" style={{ fontSize: 13 }}>No patients in this category</Text>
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
              <div className="dashboard__patient-status">
                <Badge
                  status={ANALYSIS_STATUS_COLORS[patient.ai_analysis_status]}
                  text={
                    <Text style={{ fontSize: 12 }}>
                      {ANALYSIS_STATUS_LABELS[patient.ai_analysis_status]}
                    </Text>
                  }
                />
              </div>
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
  onSelect: PropTypes.func.isRequired,
  onFilterChange: PropTypes.func.isRequired,
};

function Header({ patient }) {
  return (
    <div className="dashboard__header">
      <div>
        <Title level={4} style={{ margin: 0 }}>
          {patient ? patient.patient_identifier : 'Clinical Trial Screener'}
        </Title>
        {patient && (
          <Text type="secondary" style={{ fontSize: 12 }}>
            Created {new Date(patient.created_at).toLocaleDateString()}
          </Text>
        )}
      </div>
      {patient && (
        <Tag color={ANALYSIS_STATUS_COLORS[patient.ai_analysis_status]}>
          {ANALYSIS_STATUS_LABELS[patient.ai_analysis_status]}
        </Tag>
      )}
    </div>
  );
}

Header.propTypes = {
  patient: PropTypes.object,
};

function NotesCard({ notes }) {
  return (
    <Card
      className="dashboard__notes-card"
      title="Medical Notes"
      size="small"
    >
      <div className="dashboard__notes-content">{notes}</div>
    </Card>
  );
}

NotesCard.propTypes = {
  notes: PropTypes.string.isRequired,
};

function AnalysisPanel({ patient, analysis, analyzing, approving, onAnalyze, onApprove }) {
  const isPending = patient.ai_analysis_status === ANALYSIS_STATUS.PENDING;
  const isEligible = patient.ai_analysis_status === ANALYSIS_STATUS.ELIGIBLE;
  const isReviewed = patient.ai_analysis_status === ANALYSIS_STATUS.REVIEWED;
  const hasAnalysis = !!analysis;

  return (
    <Card
      className="dashboard__analysis-card"
      title="AI Sentry Analysis"
      size="small"
      extra={
        isPending && (
          <Button
            type="primary"
            icon={<ExperimentOutlined />}
            onClick={onAnalyze}
            loading={analyzing}
          >
            Run AS-Sentry Analysis
          </Button>
        )
      }
    >
      {analyzing && (
        <div className="dashboard__scanning">
          <Spin size="large" />
          <span className="dashboard__scanning-text">
            Scanning medical notes against GTX-102 criteria...
          </span>
        </div>
      )}

      {!analyzing && !hasAnalysis && isPending && (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No analysis run yet. Click the button above to begin."
        />
      )}

      {!analyzing && hasAnalysis && (
        <>
          {analysis.trial && <TrialInfo trial={analysis.trial} />}
          <ReasoningTrace steps={analysis.reasoning_trace} />
          <Verdict
            isMatch={analysis.is_match_likely}
            guardrailTriggered={analysis.guardrail_triggered}
          />
          {isEligible && (
            <div className="dashboard__approve-section">
              <Button
                type="primary"
                size="large"
                onClick={onApprove}
                loading={approving}
                style={{ minWidth: 280 }}
              >
                Approve for Physician Review
              </Button>
            </div>
          )}
          {isReviewed && (
            <div className="dashboard__approve-section">
              <Tag color="purple" style={{ fontSize: 14, padding: '4px 16px' }}>
                <SafetyCertificateOutlined /> Approved for Physician Review
              </Tag>
            </div>
          )}
        </>
      )}
    </Card>
  );
}

AnalysisPanel.propTypes = {
  patient: PropTypes.object.isRequired,
  analysis: PropTypes.object,
  analyzing: PropTypes.bool.isRequired,
  approving: PropTypes.bool.isRequired,
  onAnalyze: PropTypes.func.isRequired,
  onApprove: PropTypes.func.isRequired,
};

function TrialInfo({ trial }) {
  return (
    <div className="dashboard__trial-info">
      <div className="dashboard__trial-info-row">
        <Text strong>{trial.title}</Text>
      </div>
      <div className="dashboard__trial-info-row">
        <Text type="secondary" style={{ fontSize: 12 }}>
          {trial.nct_id} &middot; {(trial.phases || []).join(' / ')} &middot; {trial.status} &middot; {trial.sponsor}
        </Text>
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

function ReasoningTrace({ steps }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="dashboard__reasoning">
      <p className="dashboard__sidebar-title" style={{ marginBottom: 12 }}>
        Reasoning Trace
      </p>
      {steps.map((step, idx) => {
        const lower = step.toLowerCase();
        const isGuardrail = step.startsWith('GUARDRAIL');

        const failPatterns = [
          'does not meet', 'does not', 'not eligible', 'ineligible',
          'not met', 'fails', 'outside', 'is not', 'are not',
        ];
        const passPatterns = [
          'meets', 'meeting', 'eligible', 'exceeds', 'exceeding',
          'falls within', 'within the', 'longer than', 'is longer',
          'met the', 'satisf', 'well-controlled', 'well controlled',
        ];

        const isFail = !isGuardrail && failPatterns.some((p) => lower.includes(p));
        const isPass = !isGuardrail && !isFail && passPatterns.some((p) => lower.includes(p));

        let icon = null;
        if (isGuardrail) {
          icon = <WarningFilled style={{ color: '#cf1322', marginRight: 8 }} />;
        } else if (isFail) {
          icon = <CloseCircleFilled style={{ color: '#cf1322', marginRight: 8 }} />;
        } else if (isPass) {
          icon = <CheckCircleFilled style={{ color: '#52c41a', marginRight: 8 }} />;
        }

        return (
          <div
            key={idx}
            className={`dashboard__reasoning-step${
              isGuardrail ? ' dashboard__reasoning-step--guardrail' : ''
            }`}
          >
            {icon}
            {step}
          </div>
        );
      })}
    </div>
  );
}

ReasoningTrace.propTypes = {
  steps: PropTypes.arrayOf(PropTypes.string),
};

function Verdict({ isMatch, guardrailTriggered }) {
  return (
    <div
      className={`dashboard__verdict dashboard__verdict--${
        isMatch ? 'eligible' : 'ineligible'
      }`}
    >
      <div className="dashboard__verdict-label">System Determination</div>
      <div
        className="dashboard__verdict-value"
        style={{ color: isMatch ? '#52c41a' : '#cf1322' }}
      >
        {isMatch ? (
          <>
            <CheckCircleFilled /> Eligible
          </>
        ) : (
          <>
            <CloseCircleFilled /> Ineligible
          </>
        )}
      </div>
      {guardrailTriggered && (
        <Text
          type="danger"
          style={{ fontSize: 12, display: 'block', marginTop: 8 }}
        >
          <WarningFilled /> Overridden by System Guardrail
        </Text>
      )}
    </div>
  );
}

Verdict.propTypes = {
  isMatch: PropTypes.bool.isRequired,
  guardrailTriggered: PropTypes.bool,
};

export default Dashboard;
