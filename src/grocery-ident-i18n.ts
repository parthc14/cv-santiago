export const groceryIdentContent = {
  en: {
    header: {
      h1: 'Grocery Identification Microservice',
      subtitle: 'Near real-time inventory event processing at scale',
    },
    nav: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Grocery Identification',
    },
    sections: {
      overview: {
        title: 'Overview',
        content: [
          'Built at Amazon WW Grocery, the Grocery Identification Microservice processes 10K-100K inventory updates per day in near real-time.',
          'I led three engineers from design reviews through automated tests, deployment, monitoring and production support. Six or more dependent services received grocery-only events without changing their code.',
        ],
      },
      requirements: {
        title: 'Key Requirements',
        items: [
          'Process 10,000 to 100,000 inventory events daily',
          'Near real-time delivery of grocery updates',
          'High availability and fault tolerance',
          'Scalable to handle peak traffic periods',
          'Integration with downstream systems (inventory management, analytics)',
        ],
      },
      architecture: {
        title: 'System Design',
        content: [
          'Event-driven microservice using SNS/SQS for message handling',
          'Distributed processing to handle variable load patterns',
          'DynamoDB for low-latency state management',
          'Lambda functions for serverless compute',
          'Comprehensive monitoring and alerting via CloudWatch',
        ],
      },
      challenges: {
        title: 'Technical Challenges & Solutions',
        items: [
          {
            challenge: 'Volume Variability',
            solution: 'Auto-scaling policies to handle 10x variance in daily load',
          },
          {
            challenge: 'Data Consistency',
            solution: 'Idempotent processing and distributed transaction patterns',
          },
          {
            challenge: 'Latency Requirements',
            solution: 'Optimized database queries and in-memory caching',
          },
          {
            challenge: 'Integration Complexity',
            solution: 'Event schema versioning and backward compatibility',
          },
        ],
      },
      technologies: {
        title: 'Technologies Used',
        categories: [
          { name: 'Messaging', items: ['SNS', 'SQS'] },
          { name: 'Compute', items: ['AWS Lambda', 'EC2'] },
          { name: 'Storage', items: ['DynamoDB', 'S3'] },
          { name: 'Monitoring', items: ['CloudWatch', 'X-Ray'] },
          { name: 'Languages', items: ['Java', 'Kotlin'] },
        ],
      },
      impact: {
        title: 'Business Impact',
        content: [
          'Separates grocery events from Amazon Core Inventory before delivery',
          'Supports 6+ downstream services without requiring consumer code changes',
          'Processes 10K–100K inventory updates per day with automatic retries',
        ],
      },
      learnings: {
        title: 'Key Learnings',
        content: [
          'End-to-end ownership from design through operations is critical for system reliability',
          'Careful attention to distributed systems patterns (idempotency, eventual consistency) is essential at scale',
          'Monitoring and observability must be built in from day one, not added later',
          'Understanding upstream and downstream dependencies is crucial for successful integration',
        ],
      },
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        {
          q: 'How does the service handle variable load (10K-100K events/day)?',
          a: 'We use auto-scaling policies on Lambda and SQS to automatically adjust capacity based on incoming traffic. During peak hours, the system scales horizontally to handle the increased load.',
        },
        {
          q: 'What happens if an event fails to process?',
          a: 'Events are idempotently processed with automatic retries. Dead-letter queues capture events that fail after retries for manual investigation and recovery.',
        },
        {
          q: 'How is data consistency maintained?',
          a: 'We use DynamoDB transactions for critical state changes and implement distributed transaction patterns to ensure consistency across services.',
        },
        {
          q: 'How do you monitor and debug issues?',
          a: 'CloudWatch provides metric collection, X-Ray enables distributed tracing, and custom dashboards give visibility into service health and performance.',
        },
      ],
    },
  },
};
