
export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  tag?: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
