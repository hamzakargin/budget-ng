import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BudgetService } from './budget.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  desc = '';
  amount: number | null = null;
  envelope = this.budget.envelopes[0].name;

  constructor(public budget: BudgetService) {}

  add() {
    if (!this.desc.trim() || !this.amount || this.amount <= 0) return;
    this.budget.record({ desc: this.desc.trim(), amount: this.amount, envelope: this.envelope });
    this.desc = '';
    this.amount = null;
  }
}
