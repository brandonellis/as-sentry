import PropTypes from 'prop-types';
import {
  CheckCircleFilled,
  CloseCircleFilled,
  WarningFilled,
} from '@ant-design/icons';
import { classifyReasoningStep } from '@/helpers/dashboard.helper';

const STEP_ICONS = {
  pass: <CheckCircleFilled className="dashboard__reasoning-icon dashboard__reasoning-icon--pass" />,
  fail: <CloseCircleFilled className="dashboard__reasoning-icon dashboard__reasoning-icon--fail" />,
  guardrail: <WarningFilled className="dashboard__reasoning-icon dashboard__reasoning-icon--fail" />,
  neutral: null,
};

function ReasoningTrace({ steps }) {
  if (!steps || steps.length === 0) return null;

  return (
    <div className="dashboard__reasoning">
      <p className="dashboard__section-label">Reasoning Trace</p>
      <div className="dashboard__reasoning-list">
        {steps.map((step, idx) => {
          const kind = classifyReasoningStep(step);

          return (
            <div
              key={idx}
              className={`dashboard__reasoning-step dashboard__reasoning-step--${kind}`}
            >
              {STEP_ICONS[kind]}
              <span className="dashboard__reasoning-text">{step}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

ReasoningTrace.propTypes = {
  steps: PropTypes.arrayOf(PropTypes.string),
};

export default ReasoningTrace;
