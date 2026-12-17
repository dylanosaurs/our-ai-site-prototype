// UX prototype data only. This is not an official OUR.ai listing or evaluation record.
// Source links below point to the existing WG-04 public repository.
// For an official site, keep the approved tool-card and review records as the
// single source of truth and generate this data rather than editing it by hand.
window.OUR_TOOL_CATALOG = [
  {
    id: 'survey-planning',
    title: 'Survey Planning & Methodology',
    task: 'Plan a survey',
    phases: ['01. Study Planning & Design'],
    type: 'AI skill pack',
    group: 'WG-04',
    sourceVersion: 'v1.0.0 (not verified as a pinned release)',
    description: 'A four-module skill package covering survey suitability, measurement, sampling and question development.',
    purpose: 'Supports researchers preparing an evidence-informed survey study, from checking whether a survey is suitable to planning measurement, sampling and question testing.',
    cautions: 'Inspect the model requirements, source instructions and evaluation materials. The repository documents mocked evaluation runs; that is not an independent OUR.ai Scored review.',
    data: 'Data handling has not been independently verified for this prototype. Read the tool documentation before sharing research data with any AI provider.',
    github: 'https://github.com/open-user-research/wg04-quant-skills/tree/main/survey-planning',
    release: null,
    review: 'No verified OUR.ai Screened / Scored label',
    terms: 'survey questionnaire sampling weighting measurement preanalysis planning'
  },
  {
    id: 'survey-suitability',
    title: 'Survey Suitability Gate',
    task: 'Choose a method',
    phases: ['01. Study Planning & Design'],
    type: 'AI skill',
    group: 'WG-04',
    sourceVersion: 'v0.3.1-draft',
    description: 'Helps assess whether a proposed survey can answer the research question before drafting begins.',
    purpose: 'Helps researchers examine a proposed survey brief and decide whether a survey, mixed methods, another method or more clarification is appropriate.',
    cautions: 'The source describes this as a draft awaiting cross-model behavioural validation. Treat outputs as recommendations for human review.',
    data: 'Data handling has not been independently verified for this prototype. Use synthetic briefs for testing and review the source before submitting real data.',
    github: 'https://github.com/open-user-research/wg04-quant-skills/tree/main/survey-suitability-gate',
    release: null,
    review: 'No verified OUR.ai Screened / Scored label',
    terms: 'survey suitability method routing gate discovery research design'
  }
];
