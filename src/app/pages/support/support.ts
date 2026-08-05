import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FaqItem {
  question: string;
  answer: string;
  isOpen?: boolean;
}

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './support.html',
  styleUrl: './support.css',
})
export class Support {
  ticketName = '';
  ticketEmail = '';
  issueType = 'Technical Issue';
  ticketMessage = '';

  ticketSubmitted = false;
  showChatModal = false;

  faqs: FaqItem[] = [
    { question: 'How do I manage multi-factor authentication (2FA)?', answer: 'Go to Settings > Security tab to toggle Two-Factor Authentication and configure your authenticator app.', isOpen: true },
    { question: 'How can I export reports and analytics data?', answer: 'Click on the "Generate PDF / CSV" or "Export Analytics" button at the top right of the Reports or Analytics page.', isOpen: false },
    { question: 'What are the user access levels available?', answer: 'We offer System Admin, Product Manager, Lead Developer, UX Designer, Editor, and standard User permissions.', isOpen: false },
    { question: 'Is theme switching persistent across sessions?', answer: 'Yes! Your dark/light theme preference is automatically stored in your browser local storage.', isOpen: false }
  ];

  submitTicket() {
    if (!this.ticketName || !this.ticketEmail || !this.ticketMessage) return;
    this.ticketSubmitted = true;
    setTimeout(() => {
      this.ticketName = '';
      this.ticketEmail = '';
      this.ticketMessage = '';
      this.ticketSubmitted = false;
    }, 4000);
  }

  toggleFaq(faq: FaqItem) {
    faq.isOpen = !faq.isOpen;
  }
}
