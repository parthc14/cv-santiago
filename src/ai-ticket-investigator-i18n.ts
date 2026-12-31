export const investigatorContent = {
  en: {
    header: {
      h1: 'AI Ticket Auto-Investigator',
      subtitle:
        'I built an AWS service that ranks likely root causes from production evidence. A first pass now takes about a minute, down from 30–60 minutes.',
    },
    nav: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'AI Ticket Auto-Investigator',
    },
    sections: {
      workflow: {
        title: 'How it works',
        steps: [
          {
            label: 'Prepare',
            detail:
              'An operational ticket starts a LangGraph workflow. Deterministic steps classify the ticket, extract text with OCR and redact personal information before the model sees it.',
          },
          {
            label: 'Retrieve',
            detail:
              'The workflow gathers production evidence and retrieves relevant runbooks and past incident patterns from a curated S3 knowledge base.',
          },
          {
            label: 'Rank',
            detail:
              'Claude on Amazon Bedrock works within a bounded tool loop. The workflow validates the output schema before posting ranked root-cause findings.',
          },
          {
            label: 'Review',
            detail:
              'For Sev-2 and higher severity incidents, Slack alerts the on-call engineer to review the findings before anything reaches the customer.',
          },
        ],
      },
      impact: {
        title: 'Results',
        text: 'At roughly $0.30 per ticket, the system produces a first pass in about 60 seconds. On 136 labeled tickets, prompt tuning and retrieval improved root-cause precision from 62% to 89%. The investigator saves about seven engineering hours per on-call rotation. I lead one developer and am driving adoption across three teams.',
      },
    },
    faq: {
      items: [],
    },
  },
}
