import PropTypes from 'prop-types';
import { Typography, Tag } from 'antd';
import { ExperimentOutlined } from '@ant-design/icons';
import {
  ANALYSIS_STATUS_LABELS,
} from '@/constants/dashboard.constants';
import { getStatusTagClass } from '@/helpers/dashboard.helper';

const { Title, Text } = Typography;

function PatientHeader({ patient, selectedTrial }) {
  return (
    <div className="dashboard__header">
      <div className="dashboard__header-left">
        <div>
          <Title level={4} className="dashboard__header-title">
            {patient ? patient.patient_identifier : 'Clinical Trial Screener'}
          </Title>
          {selectedTrial && (
            <div className="dashboard__header-trial">
              <ExperimentOutlined />
              <Text className="dashboard__header-trial-title" ellipsis={{ tooltip: selectedTrial.title }}>
                {selectedTrial.title}
              </Text>
              <Tag className="ls-tag ls-tag--info">{selectedTrial.nct_id}</Tag>
            </div>
          )}
          {!selectedTrial && patient && (
            <div className="dashboard__header-date">
              Created {new Date(patient.created_at).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
      {patient && (
        <span className={getStatusTagClass(patient.ai_analysis_status)}>
          {ANALYSIS_STATUS_LABELS[patient.ai_analysis_status]}
        </span>
      )}
    </div>
  );
}

PatientHeader.propTypes = {
  patient: PropTypes.object,
  selectedTrial: PropTypes.object,
};

export default PatientHeader;
