import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Subject, throwError } from 'rxjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContactResponse } from '../../core/models/contact.model';
import { ContactService } from '../../core/services/contact.service';
import { ContactComponent } from './contact.component';

describe('ContactComponent', () => {
  let contactService: { sendMessage: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    contactService = { sendMessage: vi.fn() };
    TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [{ provide: ContactService, useValue: contactService }]
    });
  });

  it('does not send an invalid contact form and displays validation feedback', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;

    component.onSubmit();
    fixture.detectChanges();

    expect(contactService.sendMessage).not.toHaveBeenCalled();
    expect(fixture.nativeElement.textContent).toContain('Please provide your name');
  });

  it('shows a pending state and then the successful submission response', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;
    const response = new Subject<ContactResponse>();
    contactService.sendMessage.mockReturnValue(response);
    component.contactForm.setValue({
      name: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'Portfolio inquiry',
      message: 'Please contact me about this role.'
    });

    component.onSubmit();
    fixture.detectChanges();

    expect(component.isSubmitting()).toBe(true);
    expect(fixture.nativeElement.querySelector('button[type="submit"]').disabled).toBe(true);

    response.next({ success: true, message: 'Thank you, Jane Doe!' });
    fixture.detectChanges();

    expect(component.isSubmitting()).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('Thank you, Jane Doe!');
    expect(component.contactForm.pristine).toBe(true);
  });

  it('shows a friendly rate-limit message when the server rejects a submission', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    const component = fixture.componentInstance;
    contactService.sendMessage.mockReturnValue(
      throwError(() => new HttpErrorResponse({ status: 429, statusText: 'Too Many Requests' }))
    );
    component.contactForm.setValue({
      name: 'Jane Doe',
      email: 'jane@example.com',
      subject: 'Portfolio inquiry',
      message: 'Please contact me about this role.'
    });

    component.onSubmit();
    fixture.detectChanges();

    expect(component.isSubmitting()).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('Too many messages sent recently');
  });
});
