export const DASHBOARD_ACTIONS = {
  SELECT_PATIENT: 'SELECT_PATIENT',
  SET_STATUS_FILTER: 'SET_STATUS_FILTER',
  SET_SELECTED_TRIAL: 'SET_SELECTED_TRIAL',
  ANALYSIS_START: 'ANALYSIS_START',
  ANALYSIS_SUCCESS: 'ANALYSIS_SUCCESS',
  ANALYSIS_ERROR: 'ANALYSIS_ERROR',
  APPROVE_START: 'APPROVE_START',
  APPROVE_SUCCESS: 'APPROVE_SUCCESS',
  APPROVE_ERROR: 'APPROVE_ERROR',
  ANALYZE_ALL_START: 'ANALYZE_ALL_START',
  ANALYZE_ALL_PROGRESS: 'ANALYZE_ALL_PROGRESS',
  ANALYZE_ALL_DONE: 'ANALYZE_ALL_DONE',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

export const initialDashboardState = {
  selectedPatientId: null,
  selectedTrialNctId: null,
  selectedTrial: null,
  statusFilter: 'all',
  analyzing: false,
  approving: false,
  batchAnalyzing: false,
  batchProgress: 0,
  batchTotal: 0,
  analysisResult: null,
  error: null,
};

export function dashboardReducer(state, action) {
  switch (action.type) {
    case DASHBOARD_ACTIONS.SELECT_PATIENT:
      return {
        ...state,
        selectedPatientId: action.payload,
        analysisResult: null,
        error: null,
      };

    case DASHBOARD_ACTIONS.SET_STATUS_FILTER:
      return {
        ...state,
        statusFilter: action.payload,
      };

    case DASHBOARD_ACTIONS.SET_SELECTED_TRIAL:
      return {
        ...state,
        selectedTrialNctId: action.payload.nctId,
        selectedTrial: action.payload.trial || null,
        analysisResult: null,
        error: null,
      };

    case DASHBOARD_ACTIONS.ANALYSIS_START:
      return { ...state, analyzing: true, error: null, analysisResult: null };

    case DASHBOARD_ACTIONS.ANALYSIS_SUCCESS:
      return { ...state, analyzing: false, analysisResult: action.payload };

    case DASHBOARD_ACTIONS.ANALYSIS_ERROR:
      return { ...state, analyzing: false, error: action.payload };

    case DASHBOARD_ACTIONS.APPROVE_START:
      return { ...state, approving: true, error: null };

    case DASHBOARD_ACTIONS.APPROVE_SUCCESS:
      return { ...state, approving: false };

    case DASHBOARD_ACTIONS.APPROVE_ERROR:
      return { ...state, approving: false, error: action.payload };

    case DASHBOARD_ACTIONS.ANALYZE_ALL_START:
      return { ...state, batchAnalyzing: true, batchProgress: 0, batchTotal: action.payload, error: null };

    case DASHBOARD_ACTIONS.ANALYZE_ALL_PROGRESS:
      return { ...state, batchProgress: action.payload };

    case DASHBOARD_ACTIONS.ANALYZE_ALL_DONE:
      return { ...state, batchAnalyzing: false, batchProgress: 0, batchTotal: 0 };

    case DASHBOARD_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };

    default:
      return state;
  }
}
