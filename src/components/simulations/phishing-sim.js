const phishingEmails = [
  {
    id: 1,
    subject: 'Your Netflix Account Has Been Suspended',
    sender: 'netflix@netflix.com',
    content: 'Dear Customer,\n\nYour Netflix account has been suspended due to a billing issue. Please click the link below to update your payment information.\n\nhttp://netflix-billing-update.com\n\nRegards,\nNetflix Support',
    isPhishing: true,
    explanation: 'This is a phishing attempt. The link is fake and designed to steal your payment information. Netflix never asks for sensitive information via email.'
  },
  {
    id: 2,
    subject: 'Your PayPal Account Has Been Limited',
    sender: 'paypal@paypal.com',
    content: 'Dear Customer,\n\nYour PayPal account has been limited due to suspicious activity. Please click the link below to verify your account.\n\nhttp://paypal-verify-account.com\n\nRegards,\nPayPal Support',
    isPhishing: true,
    explanation: 'This is a phishing attempt. The link is fake and designed to steal your login credentials. PayPal never asks for sensitive information via email.'
  },
  {
    id: 3,
    subject: 'Your Apple ID Has Been Locked',
    sender: 'apple@apple.com',
    content: 'Dear Customer,\n\nYour Apple ID has been locked due to suspicious activity. Please click the link below to unlock your account.\n\nhttp://apple-unlock-account.com\n\nRegards,\nApple Support',
    isPhishing: true,
    explanation: 'This is a phishing attempt. The link is fake and designed to steal your login credentials. Apple never asks for sensitive information via email.'
  },
  {
    id: 4,
    subject: 'Your Amazon Order Has Been Delayed',
    sender: 'amazon@amazon.com',
    content: 'Dear Customer,\n\nYour Amazon order has been delayed due to an issue with your shipping address. Please click the link below to update your shipping address.\n\nhttp://amazon-update-address.com\n\nRegards,\nAmazon Support',
    isPhishing: true,
    explanation: 'This is a phishing attempt. The link is fake and designed to steal your personal information. Amazon never asks for sensitive information via email.'
  },
  {
    id: 5,
    subject: 'Your Microsoft Account Has Been Compromised',
    sender: 'microsoft@microsoft.com',
    content: 'Dear Customer,\n\nYour Microsoft account has been compromised. Please click the link below to secure your account.\n\nhttp://microsoft-secure-account.com\n\nRegards,\nMicrosoft Support',
    isPhishing: true,
    explanation: 'This is a phishing attempt. The link is fake and designed to steal your login credentials. Microsoft never asks for sensitive information via email.'
  }
];

export default phishingEmails; 