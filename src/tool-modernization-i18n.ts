export const modernizationContent = {
  en: {
    header: {
      h1: 'Tool Modernization & Performance',
      subtitle:
        'I led the migration of internal Amazon Physical Stores tools from AngularJS to React while keeping releases reversible.',
    },
    nav: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Tool Modernization & Performance',
    },
    sections: {
      workflow: {
        title: 'How it works',
        steps: [
          {
            label: 'Migrate',
            detail:
              'I divided the move from AngularJS to React into incremental releases across three or more tools.',
          },
          {
            label: 'Roll out',
            detail:
              'Feature flags made it possible to switch back during rollout. Automated tests checked changes before deployment.',
          },
          {
            label: 'Optimize',
            detail:
              'I profiled the applications to identify bottlenecks and optimized dependencies to improve performance.',
          },
        ],
      },
      impact: {
        title: 'Results',
        text: 'Performance improved by 49%, saving $68 per user. Separately, workflow automation saved $63,000 each month.',
      },
    },
    faq: {
      items: [],
    },
  },
}
