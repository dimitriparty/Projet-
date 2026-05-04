import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <p>&copy; 2026 Code2Work — Contact CRM</p>
    </footer>
  `,
  styles: `
    .footer {
      background-color: #1e293b;
      color: #94a3b8;
      text-align: center;
      padding: 16px 20px;
      font-size: 14px;
    }
  `,
})
export class FooterComponent {}
