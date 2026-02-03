import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cron-expression-evaluator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cron-expression-evaluator.component.html',
  styleUrls: ['./cron-expression-evaluator.component.css']
})
export class CronExpressionEvaluatorComponent {
  cronExpression: string = '';
  cronFields = { seconds: '*', minutes: '*', hours: '*', days: '*', month: '*', dayOfWeek: '*' };
  activeFields = { seconds: false, minutes: false, hours: false, days: false, month: false, dayOfWeek: false };

  onCronChange(value: string | Event) {
    // Support both (ngModelChange) string values and native input events
    const raw =
      typeof value === 'string'
        ? value
        : (value?.target as HTMLInputElement | null)?.value ?? '';

    const trimmed = raw.trim();

    // Empty input → reset to defaults
    if (!trimmed) {
      this.resetFields();
      return;
    }

    // Split on one-or-more whitespace to tolerate extra spaces
    const parts = trimmed.split(/\s+/);

    // Expression must contain exactly 6 parts; otherwise treat as invalid
    if (parts.length !== 6) {
      this.resetFields();
      return;
    }

    const [seconds, minutes, hours, days, month, dayOfWeek] = parts;

    this.cronFields = {
      seconds: seconds || '*',
      minutes: minutes || '*',
      hours: hours || '*',
      days: days || '*',
      month: month || '*',
      dayOfWeek: dayOfWeek || '*',
    };

    // Mark a field as "active" when it is explicitly set (not '*')
    this.activeFields = {
      seconds: this.cronFields.seconds !== '*',
      minutes: this.cronFields.minutes !== '*',
      hours: this.cronFields.hours !== '*',
      days: this.cronFields.days !== '*',
      month: this.cronFields.month !== '*',
      dayOfWeek: this.cronFields.dayOfWeek !== '*',
    };
  }

  private resetFields(): void {
    this.cronFields = {
      seconds: '*',
      minutes: '*',
      hours: '*',
      days: '*',
      month: '*',
      dayOfWeek: '*',
    };

    this.activeFields = {
      seconds: false,
      minutes: false,
      hours: false,
      days: false,
      month: false,
      dayOfWeek: false,
    };
  }
}
