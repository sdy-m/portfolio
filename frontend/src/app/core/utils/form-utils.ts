import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl } from '@angular/forms';

/** One list entry per line; blank lines are dropped. */
export function fromLines(text: string | null | undefined): string[] {
  return (text ?? '').split(/\r?\n/).map(line => line.trim()).filter(line => line.length > 0);
}

export function toLines(items: string[] | null | undefined): string {
  return (items ?? []).join('\n');
}

/** Comma- or newline-separated entries; blanks are dropped. */
export function fromCsv(text: string | null | undefined): string[] {
  return (text ?? '').split(/[,\n]/).map(item => item.trim()).filter(item => item.length > 0);
}

export function isInvalid(control: AbstractControl | null): boolean {
  return !!control && control.invalid && (control.dirty || control.touched);
}

export function apiErrorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return 'Unable to reach the server.';
    }
    const message = (error.error as { message?: string } | null)?.message;
    if (message && error.status < 500) {
      return message;
    }
  }
  return fallback;
}
