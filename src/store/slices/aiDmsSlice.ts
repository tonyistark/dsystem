import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type StepKey =
  | 'customerIntake'
  | 'vehicleSelection'
  | 'tradeAppraisal'
  | 'financing'
  | 'fniProducts'
  | 'dealStructure'
  | 'documentation'
  | 'fundingDelivery';

export interface LeadWorkflowState {
  leadId: string;
  currentStep: number; // index in steps array
  completedSteps: number[];
  expandedSections: StepKey[];
  scrollPosition: number;
  lastModified: string;
  modifiedBy?: string;
  formData: Record<string, any>;
  validationErrors: string[];
  warnings: string[];
  notes: string[];
}

export interface AiDmsState {
  byLeadId: Record<string, LeadWorkflowState>;
  steps: StepKey[];
}

const defaultSteps: StepKey[] = [
  'customerIntake',
  'vehicleSelection',
  'tradeAppraisal',
  'financing',
  'fniProducts',
  'dealStructure',
  'documentation',
  'fundingDelivery',
];

const initialState: AiDmsState = {
  byLeadId: {},
  steps: defaultSteps,
};

const slice = createSlice({
  name: 'aiDms',
  initialState,
  reducers: {
    ensureLeadState: (state, action: PayloadAction<{ leadId: string }>) => {
      const { leadId } = action.payload;
      if (!state.byLeadId[leadId]) {
        state.byLeadId[leadId] = {
          leadId,
          currentStep: 0,
          completedSteps: [],
          expandedSections: ['customerIntake'],
          scrollPosition: 0,
          lastModified: new Date().toISOString(),
          formData: {},
          validationErrors: [],
          warnings: [],
          notes: [],
        };
      }
    },
    setCurrentStep: (state, action: PayloadAction<{ leadId: string; stepIndex: number }>) => {
      const s = state.byLeadId[action.payload.leadId];
      if (!s) return;
      s.currentStep = action.payload.stepIndex;
      const sk = state.steps[action.payload.stepIndex];
      if (sk && !s.expandedSections.includes(sk)) s.expandedSections.push(sk);
      s.lastModified = new Date().toISOString();
    },
    completeStep: (state, action: PayloadAction<{ leadId: string; stepIndex: number }>) => {
      const s = state.byLeadId[action.payload.leadId];
      if (!s) return;
      if (!s.completedSteps.includes(action.payload.stepIndex)) {
        s.completedSteps.push(action.payload.stepIndex);
      }
      s.lastModified = new Date().toISOString();
    },
    updateFormData: (state, action: PayloadAction<{ leadId: string; path: string; value: any }>) => {
      const s = state.byLeadId[action.payload.leadId];
      if (!s) return;
      // shallow path set: e.g., 'customerIntake.customerInfo.firstName'
      const keys = action.payload.path.split('.');
      let cursor: any = s.formData;
      for (let i = 0; i < keys.length - 1; i++) {
        const k = keys[i];
        if (cursor[k] === undefined) cursor[k] = {};
        cursor = cursor[k];
      }
      cursor[keys[keys.length - 1]] = action.payload.value;
      s.lastModified = new Date().toISOString();
    },
    setExpandedSections: (state, action: PayloadAction<{ leadId: string; sections: StepKey[] }>) => {
      const s = state.byLeadId[action.payload.leadId];
      if (!s) return;
      s.expandedSections = action.payload.sections;
      s.lastModified = new Date().toISOString();
    },
    setScrollPosition: (state, action: PayloadAction<{ leadId: string; y: number }>) => {
      const s = state.byLeadId[action.payload.leadId];
      if (!s) return;
      s.scrollPosition = action.payload.y;
    },
    hydrateLeadState: (state, action: PayloadAction<LeadWorkflowState>) => {
      state.byLeadId[action.payload.leadId] = action.payload;
    },
    resetLeadState: (state, action: PayloadAction<{ leadId: string }>) => {
      delete state.byLeadId[action.payload.leadId];
    },
  },
});

export const {
  ensureLeadState,
  setCurrentStep,
  completeStep,
  updateFormData,
  setExpandedSections,
  setScrollPosition,
  hydrateLeadState,
  resetLeadState,
} = slice.actions;

export const selectAiDms = (leadId: string) => (state: any): LeadWorkflowState | undefined => state.aiDms.byLeadId[leadId];
export const selectAiDmsSteps = (state: any): StepKey[] => state.aiDms.steps;

export default slice.reducer;
