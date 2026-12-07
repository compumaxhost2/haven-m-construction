"use client";
import { useEffect, useState } from 'react';

const EMAIL_USER = 'gus';
const EMAIL_DOMAIN = 'havenmconstruction.com';

export function getProtectedEmail(): string {
  return [EMAIL_USER, EMAIL_DOMAIN].join('@');
}

export function getGmailComposeUrl(email: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
}

interface ProtectedEmailProps {
  className?: string;
  children?: (email: string | null, href: string) => React.ReactNode;
  title?: string;
}

export default function ProtectedEmail({ className, children, title }: ProtectedEmailProps) {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    setEmail(getProtectedEmail());
  }, []);

  const href = email ? getGmailComposeUrl(email) : '/contact';

  if (children) {
    return <>{children(email, href)}</>;
  }

  return (
    <a
      href={href}
      target={email ? '_blank' : undefined}
      rel={email ? 'noopener noreferrer' : undefined}
      className={className}
      title={email ? title || `Email Haven M Construction on Gmail` : 'Contact Haven M Construction'}
    >
      {email || 'Email Us'}
    </a>
  );
}
