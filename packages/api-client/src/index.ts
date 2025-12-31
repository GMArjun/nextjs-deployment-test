// Export API client
export { default as apiClient } from "./client";

// Export BRCS API
export { generateMasterId, type GenerateMasterIdPayload } from "./api/brcs";

// Export CBS API
export { generateCBS, type GenerateCBSPayload } from "./api/cbs";

// Export Bank Statement API
export { generateBS, type GenerateBSPayload } from "./api/bs";

// Export NOA API
export { generateNOA, type GenerateNOAPayload } from "./api/noa";

// Export Decision Engine API
export { generateDecisionEngine, type DEPayload } from "./api/decision_engine";

// Export Perfios API
export {
  generatePerfiosReport,
  type GeneratePerfiosPayload,
} from "./api/perfios";
