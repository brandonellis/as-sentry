import PropTypes from 'prop-types';
import { Card } from 'antd';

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

export default NotesCard;
