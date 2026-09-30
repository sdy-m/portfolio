import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { ContactMessage, ContactResponse } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private readonly http = inject(HttpClient);

  // In Phase 1: Mock submission with realistic asynchronous delay
  // In Phase 2: return this.http.post<ContactResponse>('/api/contact', message);
  sendMessage(message: ContactMessage): Observable<ContactResponse> {
    console.log('Sending contact message:', message);
    return of({
      success: true,
      message: `Thank you, ${message.name}! Your message has been sent successfully. I will get back to you soon.`
    }).pipe(delay(600));
  }
}

