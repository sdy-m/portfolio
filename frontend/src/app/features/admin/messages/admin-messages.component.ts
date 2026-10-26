import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AdminApiService } from '../../../core/services/admin-api.service';
import { AdminMessage } from '../../../core/models/admin.model';
import { apiErrorMessage } from '../../../core/utils/form-utils';

@Component({
  selector: 'app-admin-messages',
  imports: [DatePipe],
  templateUrl: './admin-messages.component.html'
})
export class AdminMessagesComponent implements OnInit {
  private readonly api = inject(AdminApiService);

  readonly messages = signal<AdminMessage[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly expandedId = signal<string | null>(null);
  readonly unreadCount = computed(() => this.messages().filter(m => !m.read).length);

  ngOnInit(): void {
    this.api.getMessages().subscribe({
      next: messages => {
        this.messages.set(messages);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(apiErrorMessage(err, 'Unable to load messages.'));
        this.loading.set(false);
      }
    });
  }

  encodeSubject(subject: string): string {
    return encodeURIComponent(`Re: ${subject}`);
  }

  toggle(message: AdminMessage): void {
    const opening = this.expandedId() !== message.id;
    this.expandedId.set(opening ? message.id : null);
    if (opening && !message.read) {
      this.setRead(message, true);
    }
  }

  setRead(message: AdminMessage, read: boolean): void {
    this.api.setMessageRead(message.id, read).subscribe({
      next: updated => this.messages.update(list => list.map(m => (m.id === updated.id ? updated : m))),
      error: err => this.error.set(apiErrorMessage(err))
    });
  }

  remove(message: AdminMessage): void {
    if (!confirm(`Delete the message "${message.subject}" from ${message.name}?`)) {
      return;
    }
    this.api.deleteMessage(message.id).subscribe({
      next: () => this.messages.update(list => list.filter(m => m.id !== message.id)),
      error: err => this.error.set(apiErrorMessage(err))
    });
  }
}
