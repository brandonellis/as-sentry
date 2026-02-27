export const ANALYSIS_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  ELIGIBLE: 'eligible',
  INELIGIBLE: 'ineligible',
  REVIEWED: 'reviewed',
};

export const ANALYSIS_STATUS_LABELS = {
  [ANALYSIS_STATUS.PENDING]: 'Pending Review',
  [ANALYSIS_STATUS.PROCESSING]: 'Analyzing...',
  [ANALYSIS_STATUS.ELIGIBLE]: 'Eligible',
  [ANALYSIS_STATUS.INELIGIBLE]: 'Ineligible',
  [ANALYSIS_STATUS.REVIEWED]: 'Approved for Review',
};

export const ANALYSIS_STATUS_COLORS = {
  [ANALYSIS_STATUS.PENDING]: 'default',
  [ANALYSIS_STATUS.PROCESSING]: 'processing',
  [ANALYSIS_STATUS.ELIGIBLE]: 'success',
  [ANALYSIS_STATUS.INELIGIBLE]: 'error',
  [ANALYSIS_STATUS.REVIEWED]: 'purple',
};

export const CRITERIA_KEYS = {
  GENOTYPE: 'genotype',
  AGE: 'age',
  MEDICATION: 'medication_stability_days',
  AMBULATION: 'ambulation_status',
};

export const CRITERIA_LABELS = {
  [CRITERIA_KEYS.GENOTYPE]: 'Genotype (Deletion Required)',
  [CRITERIA_KEYS.AGE]: 'Age (4–17 years)',
  [CRITERIA_KEYS.MEDICATION]: 'Medication Stability (≥ 30 days)',
  [CRITERIA_KEYS.AMBULATION]: 'Ambulation (Independent / Minimal Assist)',
};
