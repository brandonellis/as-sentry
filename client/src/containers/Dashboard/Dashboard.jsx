import { useReducer, useCallback, useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Alert, Empty } from 'antd';
import { SafetyCertificateOutlined } from '@ant-design/icons';
import { fetchPatients, analyzePatient, approvePatient } from '@/services/patients.api';
import { DEFAULT_TRIAL_NCT_ID } from '@/constants/dashboard.constants';
import {
  dashboardReducer,
  initialDashboardState,
  DASHBOARD_ACTIONS,
} from '@/reducers/dashboard.reducer';
import Sidebar from './components/Sidebar';
import PatientHeader from './components/PatientHeader';
import NotesCard from './components/NotesCard';
import AnalysisPanel from './components/AnalysisPanel';

function Dashboard() {
  const queryClient = useQueryClient();
  const [state, dispatch] = useReducer(dashboardReducer, initialDashboardState);

  const activeNctId = state.selectedTrialNctId || DEFAULT_TRIAL_NCT_ID;

  const { data: patients = [], isLoading } = useQuery({
    queryKey: ['patients', activeNctId],
    queryFn: () => fetchPatients(activeNctId),
  });

  const selectedPatient = patients.find((p) => p.id === state.selectedPatientId);

  const handleSelectPatient = useCallback((id) => {
    dispatch({ type: DASHBOARD_ACTIONS.SELECT_PATIENT, payload: id });
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!state.selectedPatientId) return;
    dispatch({ type: DASHBOARD_ACTIONS.ANALYSIS_START });

    try {
      const result = await analyzePatient(state.selectedPatientId, activeNctId);
      dispatch({ type: DASHBOARD_ACTIONS.ANALYSIS_SUCCESS, payload: result.analysis });
      queryClient.invalidateQueries({ queryKey: ['patients', activeNctId] });
    } catch (err) {
      dispatch({ type: DASHBOARD_ACTIONS.ANALYSIS_ERROR, payload: err.message });
    }
  }, [state.selectedPatientId, activeNctId, queryClient]);

  const handleApprove = useCallback(async () => {
    if (!state.selectedPatientId) return;
    dispatch({ type: DASHBOARD_ACTIONS.APPROVE_START });

    try {
      await approvePatient(state.selectedPatientId, activeNctId);
      dispatch({ type: DASHBOARD_ACTIONS.APPROVE_SUCCESS });
      queryClient.invalidateQueries({ queryKey: ['patients', activeNctId] });
    } catch (err) {
      dispatch({ type: DASHBOARD_ACTIONS.APPROVE_ERROR, payload: err.message });
    }
  }, [state.selectedPatientId, activeNctId, queryClient]);

  const handleAnalyzeAll = useCallback(async () => {
    const pending = patients.filter((p) => p.ai_analysis_status === 'pending');
    if (pending.length === 0) return;

    dispatch({ type: DASHBOARD_ACTIONS.ANALYZE_ALL_START, payload: pending.length });

    for (let i = 0; i < pending.length; i++) {
      try {
        await analyzePatient(pending[i].id, activeNctId);
      } catch (_) {
        // continue processing remaining patients
      }
      dispatch({ type: DASHBOARD_ACTIONS.ANALYZE_ALL_PROGRESS, payload: i + 1 });
    }

    queryClient.invalidateQueries({ queryKey: ['patients', activeNctId] });
    dispatch({ type: DASHBOARD_ACTIONS.ANALYZE_ALL_DONE });
  }, [patients, activeNctId, queryClient]);

  const patientAnalysis = selectedPatient?.ai_reasoning_json;
  const isAnalysisForActiveTrial = patientAnalysis?.trial?.nct_id === activeNctId;
  const analysisData = state.analysisResult || (isAnalysisForActiveTrial ? patientAnalysis : null);

  const filteredPatients = useMemo(() => {
    if (state.statusFilter === 'all') return patients;
    return patients.filter((p) => p.ai_analysis_status === state.statusFilter);
  }, [patients, state.statusFilter]);

  const handleFilterChange = useCallback((value) => {
    dispatch({ type: DASHBOARD_ACTIONS.SET_STATUS_FILTER, payload: value });
  }, []);

  const handleTrialChange = useCallback((nctId, trial) => {
    dispatch({ type: DASHBOARD_ACTIONS.SET_SELECTED_TRIAL, payload: { nctId, trial } });
  }, []);

  return (
    <div className="dashboard">
      <Sidebar
        patients={filteredPatients}
        allPatients={patients}
        loading={isLoading}
        selectedId={state.selectedPatientId}
        statusFilter={state.statusFilter}
        selectedTrialNctId={state.selectedTrialNctId}
        batchAnalyzing={state.batchAnalyzing}
        batchProgress={state.batchProgress}
        batchTotal={state.batchTotal}
        onSelect={handleSelectPatient}
        onFilterChange={handleFilterChange}
        onTrialChange={handleTrialChange}
        onAnalyzeAll={handleAnalyzeAll}
      />
      <div className="dashboard__main">
        <PatientHeader patient={selectedPatient} selectedTrial={state.selectedTrial} />
        <div className="dashboard__content">
          {!selectedPatient ? (
            <div className="dashboard__empty">
              <SafetyCertificateOutlined className="dashboard__empty-icon" />
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="Select a patient from the sidebar to begin screening"
              />
            </div>
          ) : (
            <>
              {state.error && (
                <Alert
                  message="Analysis Error"
                  description={state.error}
                  type="error"
                  closable
                  showIcon
                  onClose={() => dispatch({ type: DASHBOARD_ACTIONS.CLEAR_ERROR })}
                  className="dashboard__error-alert"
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

export default Dashboard;
