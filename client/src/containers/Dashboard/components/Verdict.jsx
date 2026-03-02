import PropTypes from 'prop-types';
import {
  CheckCircleFilled,
  CloseCircleFilled,
  WarningFilled,
} from '@ant-design/icons';

function Verdict({ isMatch, guardrailTriggered }) {
  return (
    <div
      className={`dashboard__verdict dashboard__verdict--${
        isMatch ? 'eligible' : 'ineligible'
      }`}
    >
      <div className="dashboard__verdict-label">System Determination</div>
      <div
        className={`dashboard__verdict-value dashboard__verdict-value--${
          isMatch ? 'eligible' : 'ineligible'
        }`}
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
        <div className="dashboard__verdict-guardrail">
          <WarningFilled /> Overridden by System Guardrail
        </div>
      )}
    </div>
  );
}

Verdict.propTypes = {
  isMatch: PropTypes.bool.isRequired,
  guardrailTriggered: PropTypes.bool,
};

export default Verdict;
