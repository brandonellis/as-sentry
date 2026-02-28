import { ANALYSIS_STATUS } from '@/constants/dashboard.constants';
import { PASS_PATTERNS, FAIL_PATTERNS } from '@/constants/dashboard.constants';

const STATUS_TAG_MAP = {
  [ANALYSIS_STATUS.PENDING]: 'ls-tag',
  [ANALYSIS_STATUS.PROCESSING]: 'ls-tag ls-tag--info',
  [ANALYSIS_STATUS.ELIGIBLE]: 'ls-tag ls-tag--current',
  [ANALYSIS_STATUS.INELIGIBLE]: 'ls-tag ls-tag--danger',
  [ANALYSIS_STATUS.REVIEWED]: 'ls-tag ls-tag--timeline',
};

export function getStatusTagClass(status) {
  return STATUS_TAG_MAP[status] || 'ls-tag';
}

export function classifyReasoningStep(step) {
  const lower = step.toLowerCase();
  const isGuardrail = step.startsWith('GUARDRAIL');

  if (isGuardrail) return 'guardrail';

  const isFail = FAIL_PATTERNS.some((p) => lower.includes(p));
  if (isFail) return 'fail';

  const isPass = PASS_PATTERNS.some((p) => lower.includes(p));
  if (isPass) return 'pass';

  return 'neutral';
}
