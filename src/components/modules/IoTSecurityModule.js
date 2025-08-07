import React from 'react';
import Quiz from '../Quiz';
import Accordion from '../Accordion';

const IoTSecurityModule = () => {
  const content = {
    title: "IoT Security",
    sections: [
      {
        title: "Understanding IoT Security",
        content: `
IoT security involves protecting connected devices and networks from cyber threats.

Key Concepts:
- Device security
- Network security
- Data protection
- Access control
- Firmware updates
        `
      },
      {
        title: "IoT Security Challenges",
        content: `
Common challenges in IoT security:
- Limited device resources
- Diverse device types
- Legacy systems
- Supply chain risks
- Privacy concerns
- Update management
        `
      },
      {
        title: "Security Best Practices",
        content: `
- Use strong authentication
- Implement encryption
- Regular updates
- Network segmentation
- Access control
- Monitoring and logging
- Secure boot process
        `
      },
      {
        title: "Device Management",
        content: `
- Inventory management
- Configuration control
- Update procedures
- Access management
- Monitoring systems
- Incident response
- Backup procedures
        `
      },
      {
        title: "Emerging Threats",
        content: `
- Botnet attacks
- Data breaches
- Physical tampering
- Supply chain attacks
- Privacy violations
- Ransomware
- Zero-day exploits
        `
      }
    ]
  };

  const quizQuestions = [
    {
      question: "What is a major challenge in IoT security?",
      options: [
        { text: "Too many security features", isCorrect: false },
        { text: "Limited device resources for security measures", isCorrect: true },
        { text: "Excessive encryption", isCorrect: false },
        { text: "Too many security updates", isCorrect: false }
      ],
      explanation: "Many IoT devices have limited processing power and memory, making it challenging to implement robust security measures."
    },
    {
      question: "Why is network segmentation important for IoT security?",
      options: [
        { text: "To slow down the network", isCorrect: false },
        { text: "To isolate devices and limit the impact of breaches", isCorrect: true },
        { text: "To increase bandwidth", isCorrect: false },
        { text: "To reduce device costs", isCorrect: false }
      ],
      explanation: "Network segmentation helps contain potential breaches and limit their impact on the entire network."
    },
    {
      question: "What is a key aspect of IoT device management?",
      options: [
        { text: "Ignoring updates", isCorrect: false },
        { text: "Regular firmware updates and patch management", isCorrect: true },
        { text: "Disabling security features", isCorrect: false },
        { text: "Using default passwords", isCorrect: false }
      ],
      explanation: "Regular updates and patch management are crucial for maintaining IoT device security."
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
          <Quiz questions={quizQuestions} moduleId="iotSecurity" />
        </div>
      </Accordion>
    </div>
  );
};

export default IoTSecurityModule; 