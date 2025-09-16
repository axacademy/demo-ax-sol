export interface ImplementationPhase {
  phase: number;
  title: string;
  description: string;
  duration: string;
}

export interface KPI {
  name: string;
  description: string;
  metric: string;
}

export interface Risk {
  risk: string;
  mitigation: string;
}

export interface Solution {
  executiveSummary: string;
  problemAnalysis: {
    introduction: string;
    painPoints: {
      category: string;
      description: string;
    }[];
  };
  proposedSolution: {
    serviceName: string;
    description: string;
    coreFeatures: string[];
  };
  implementationPlan: ImplementationPhase[];
  techAndDataStack: {
    requiredTech: string[];
    dataFields: string[];
  };
  expectedOutcomes: {
    summary: string;
    kpis: KPI[];
  };
  riskAndMitigation: Risk[];
}
