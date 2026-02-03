import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-recurrence-pattern-generator',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './recurrence-pattern-generator.component.html',
  styleUrls: ['./recurrence-pattern-generator.component.css']
})
export class RecurrencePatternGeneratorComponent {
  // Add this line to expose Object to the template
  Object = Object;
  
  weekdays = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

  pattern: string = 'daily';
  time: string = '12:00';
  date: string = '1';
  selectedDays: { [key: string]: boolean } = {
    monday: false, tuesday: false, wednesday: false,
    thursday: false, friday: false, saturday: false, sunday: false
  };
  description: string = '';

  ngOnInit() {
    this.generateDescription();
  }

/*

Create Recurrence Pattern Description Module that has the following functionalities
Complete the following functionalities.

1 .Renders recurrence pattern select field

2 .Shows daily pattern description with the selected time

Example:
Input:
Pattern: Daily
Time: 10:30 AM
Output: Runs every day at 10:30.

3. Displays weekly pattern description with selected days and time

Example:
Input:
Pattern: Weekly
Days Selected: Monday, Friday
Time: 08:30 AM
Output: Runs every week on Monday, Friday at 08:30.

4. Falls back to a generic weekly description when no days are selected

Example:
Input:
Pattern: Weekly
Days Selected: 'None'
Time: 06:30 PM
Output: Runs every week at 18:30.

5. Shows monthly pattern description with selected date and time

Example:
Input:
Pattern: Monthly
Date Selected: 15
Time: 09:00 AM
Output: Runs every month on the 15th day at 09:00.

6. Handles ordinal suffixes correctly (e.g., 1st, 2nd, 3rd, 11th, etc.)

NOTE: You are free to implement the task in any other way as well but shouldn't be hardcoded.

*/

  onPatternChange(value: string) {
    this.pattern = value;
    this.generateDescription();
  }

  onTimeChange(value: string) {
    this.time = value;
    this.generateDescription();
  }

  toggleDay(day: string) {
    this.selectedDays[day] = !this.selectedDays[day];
    this.generateDescription();
  }

  onDateChange(value: string) {
    this.date = value;
    this.generateDescription();
  }

  generateDescription() {
    const timeDisplay = this.time;

    if (this.pattern === 'daily') {
      this.description = `Runs every day at ${timeDisplay}.`;
      return;
    }

    if (this.pattern === 'weekly') {
      const selectedDayNames = this.weekdays.filter((day) => this.selectedDays[day]);

      if (selectedDayNames.length === 0) {
        // Fallback when no days are selected
        this.description = `Runs every week at ${timeDisplay}.`;
      } else {
        const formattedDays = selectedDayNames.map((d) => this.capitalize(d)).join(', ');
        this.description = `Runs every week on ${formattedDays} at ${timeDisplay}.`;
      }
      return;
    }

    if (this.pattern === 'monthly') {
      const dayNumber = parseInt(this.date || '1', 10);
      const ordinal = this.ordinalSuffix(dayNumber);
      this.description = `Runs every month on the ${ordinal} day at ${timeDisplay}.`;
      return;
    }

    // Fallback (should not normally hit)
    this.description = '';
  }

  capitalize(day: string): string {
    if (!day) {
      return day;
    }
    return day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
  }

  ordinalSuffix(day: number): string {
    const value = Number(day);
    if (!Number.isFinite(value)) {
      return '';
    }

    const absValue = Math.abs(value);
    const lastTwo = absValue % 100;

    if (lastTwo >= 11 && lastTwo <= 13) {
      return `${value}th`;
    }

    const lastDigit = absValue % 10;
    switch (lastDigit) {
      case 1:
        return `${value}st`;
      case 2:
        return `${value}nd`;
      case 3:
        return `${value}rd`;
      default:
        return `${value}th`;
    }
  }

  getDaysKeys() {
    return Object.keys(this.selectedDays);
  }

}
