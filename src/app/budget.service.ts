import { Injectable, computed, signal } from '@angular/core';

export interface Envelope {
  name: string;
  limit: number;
}
export interface Expense {
  desc: string;
  amount: number;
  envelope: string;
}

@Injectable({ providedIn: 'root' })
export class BudgetService {
  readonly envelopes: Envelope[] = [
    { name: 'Groceries', limit: 400 },
    { name: 'Transport', limit: 120 },
    { name: 'Leisure', limit: 150 },
  ];

  private readonly expenses = signal<Expense[]>([]);

  readonly spent = computed(() => this.expenses().reduce((sum, e) => sum + e.amount, 0));
  readonly planned = this.envelopes.reduce((sum, e) => sum + e.limit, 0);
  readonly remaining = computed(() => this.planned - this.spent());
  readonly recent = computed(() => [...this.expenses()].reverse().slice(0, 5));

  readonly usage = computed(() =>
    this.envelopes.map(envelope => {
      const spent = this.expenses()
        .filter(e => e.envelope === envelope.name)
        .reduce((sum, e) => sum + e.amount, 0);
      return {
        ...envelope,
        spent,
        percent: Math.min(100, (spent / envelope.limit) * 100),
        over: spent > envelope.limit,
      };
    }),
  );

  record(expense: Expense) {
    this.expenses.update(list => [...list, expense]);
  }
}
