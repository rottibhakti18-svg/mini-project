import { PhishingEmail, QuizQuestion } from './types';

export const PHISHING_EMAILS: PhishingEmail[] = [
  {
    id: '1',
    sender: 'IT Support <support@company-security-update.com>',
    subject: 'URGENT: Password Reset Required',
    content: 'Your account has been flagged for suspicious activity. Please click the link below to reset your password immediately or your account will be suspended in 24 hours.',
    isPhishing: true,
    redFlags: [
      'Urgent/Threatening language',
      'Mismatched sender domain (company-security-update.com instead of company.com)',
      'Generic greeting'
    ],
    explanation: 'Legitimate IT departments rarely use threatening language or external domains for internal security updates.'
  },
  {
    id: '2',
    sender: 'HR Department <hr@company.com>',
    subject: 'Quarterly Benefits Update',
    content: 'Hello Team, please find the updated benefits guide for Q3 attached. Let us know if you have any questions.',
    isPhishing: false,
    redFlags: [],
    explanation: 'This email comes from a legitimate internal domain and contains expected information without urgent calls to action.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the most common method used in social engineering attacks?',
    options: ['Brute force', 'Phishing', 'SQL Injection', 'Malware'],
    correctAnswer: 1,
    explanation: 'Phishing is the most common social engineering technique because it exploits human psychology rather than technical vulnerabilities.'
  },
  {
    id: 'q2',
    question: 'Which of the following makes a password strong?',
    options: [
      'Using your birthdate',
      'Using "Password123!"',
      'A mix of uppercase, lowercase, numbers, and symbols',
      'Using the same password for all accounts'
    ],
    correctAnswer: 2,
    explanation: 'Complexity and length are key to password strength. Avoid predictable patterns.'
  }
];
