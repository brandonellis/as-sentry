export const DEFAULT_TRIAL_NCT_ID = 'NCT06617429';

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
  [ANALYSIS_STATUS.PENDING]: 'warning',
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

export const STATUS_FILTER_OPTIONS = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: ANALYSIS_STATUS.PENDING },
  { label: 'Eligible', value: ANALYSIS_STATUS.ELIGIBLE },
  { label: 'Ineligible', value: ANALYSIS_STATUS.INELIGIBLE },
  { label: 'Reviewed', value: ANALYSIS_STATUS.REVIEWED },
];

export const PASS_PATTERNS = [
  'meets', 'meeting', 'eligible', 'exceeds', 'exceeding',
  'falls within', 'within the', 'longer than', 'is longer',
  'met the', 'satisf', 'well-controlled', 'well controlled',
];

export const FAIL_PATTERNS = [
  'does not meet', 'does not', 'not eligible', 'ineligible',
  'not met', 'fails', 'outside', 'is not', 'are not',
];
