import PropTypes from 'prop-types';
import { Card, Button, Spin } from 'antd';
import { ExperimentOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import { ANALYSIS_STATUS } from '@/constants/dashboard.constants';
import TrialInfo from './TrialInfo';
import ReasoningTrace from './ReasoningTrace';
import Verdict from './Verdict';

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
        <div className="dashboard__pending-cta">
          <ExperimentOutlined className="dashboard__pending-icon" />
          <div className="dashboard__pending-text">
            This patient has not been screened yet. Run the AI analysis to evaluate eligibility against the GTX-102 trial criteria.
          </div>
        </div>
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
                className="dashboard__approve-btn"
              >
                Approve for Physician Review
              </Button>
            </div>
          )}
          {isReviewed && (
            <div className="dashboard__approve-section">
              <div className="dashboard__reviewed-badge">
                <SafetyCertificateOutlined /> Approved for Physician Review
              </div>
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

export default AnalysisPanel;
