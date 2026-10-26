import { Injectable, signal } from '@angular/core';

/** Tracks whether the backend API is currently unreachable so the shell can show a banner. */
@Injectable({
  providedIn: 'root'
})
export class ApiStatusService {
  readonly unavailable = signal(false);

  markUnavailable(): void {
    this.unavailable.set(true);
  }

  markAvailable(): void {
    this.unavailable.set(false);
  }
}
