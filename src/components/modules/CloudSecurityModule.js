import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const CloudSecurityModule = () => {
  const content = {
    title: "Cloud Security Fundamentals",
    sections: [
      {
        title: "What is Cloud Security?",
        content: `
Cloud security refers to the set of policies, controls, procedures, and technologies that work together to protect cloud-based systems, data, and infrastructure.

Key Concepts:
- Shared responsibility model
- Cloud service models (IaaS, PaaS, SaaS)
- Data protection
- Compliance
        `
      },
      {
        title: "Cloud Service Models",
        content: `
1. IaaS (Infrastructure as a Service): Provides virtualized computing resources over the internet.
2. PaaS (Platform as a Service): Offers hardware and software tools over the internet.
3. SaaS (Software as a Service): Delivers software applications over the internet.
        `
      },
      {
        title: "Cloud Security Challenges",
        content: `
Common challenges in cloud security:
- Data breaches and data loss
- Insecure APIs and interfaces
- Account hijacking
- Insider threats
- Compliance and legal risks
        `
      },
      {
        title: "Best Practices for Cloud Security",
        content: `
- Use strong authentication and access controls (MFA, RBAC)
- Encrypt data at rest and in transit
- Regularly update and patch systems
- Monitor and log cloud activity
- Backup data and test recovery plans
        `
      },
      {
        title: "Compliance in the Cloud",
        content: `
- Understand regulatory requirements (GDPR, HIPAA, PCI DSS)
- Use compliance tools provided by cloud vendors
- Maintain audit trails and documentation
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is the shared responsibility model in cloud security?",
      options: [
        { text: "Only the cloud provider is responsible for security", isCorrect: false },
        { text: "Only the customer is responsible for security", isCorrect: false },
        { text: "Both the provider and customer share security responsibilities", isCorrect: true },
        { text: "No one is responsible", isCorrect: false }
      ],
      explanation: "The shared responsibility model means both the provider and the customer have security responsibilities."
    },
    {
      question: "Which of the following is a best practice for cloud security?",
      options: [
        { text: "Use weak passwords", isCorrect: false },
        { text: "Disable logging", isCorrect: false },
        { text: "Encrypt data at rest and in transit", isCorrect: true },
        { text: "Ignore compliance requirements", isCorrect: false }
      ],
      explanation: "Encrypting data at rest and in transit is a key best practice for cloud security."
    },
    {
      question: "Which cloud service model provides the most customer control over the environment?",
      options: [
        { text: "SaaS", isCorrect: false },
        { text: "PaaS", isCorrect: false },
        { text: "IaaS", isCorrect: true },
        { text: "DaaS", isCorrect: false }
      ],
      explanation: "IaaS (Infrastructure as a Service) provides the most control to the customer over the environment."
    },
    {
      question: "What is a common challenge in cloud security?",
      options: [
        { text: "Unlimited bandwidth", isCorrect: false },
        { text: "Insecure APIs and interfaces", isCorrect: true },
        { text: "No need for compliance", isCorrect: false },
        { text: "Automatic encryption of all data", isCorrect: false }
      ],
      explanation: "Insecure APIs and interfaces are a common challenge in cloud security."
    },
    {
      question: "Why is it important to monitor and log cloud activity?",
      options: [
        { text: "To increase costs", isCorrect: false },
        { text: "To detect and respond to security incidents", isCorrect: true },
        { text: "To slow down the system", isCorrect: false },
        { text: "To avoid compliance", isCorrect: false }
      ],
      explanation: "Monitoring and logging cloud activity helps detect and respond to security incidents quickly."
    }
  ];

  return (
    <div className="module-content">
      <h1>{content.title}</h1>
      
      {content.sections.map((section, index) => (
        <Accordion key={index} title={section.title}>
          <div className="content-block">
            {section.content.split('\n').map((paragraph, i) => (
              <p key={i}>{paragraph.trim()}</p>
            ))}
          </div>
        </Accordion>
      ))}

      <Accordion title="Knowledge Check">
        <div className="quiz-container">
          <Quiz questions={quizQuestions} moduleId="cloudSecurity" />
        </div>
      </Accordion>
    </div>
  );
};

export default CloudSecurityModule; 