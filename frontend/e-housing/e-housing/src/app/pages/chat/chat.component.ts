import { Component, OnInit, OnDestroy } from '@angular/core';
import { ChatMessage } from '../../entities/chatMessage';
import { User } from '../../entities/user';
import { UserService } from '../../../service/user/user.service';
import { Subscription } from 'rxjs';
import { ChatMessageService } from "../../../service/chat-message/chat-message.service";

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit, OnDestroy {

  currentUser: User | undefined;
  currentUserRole: 'admin' | 'client' | undefined;

  adminId = 1;

  clients: User[] = [];

  selectedClientId: number | null = null;

  messages: ChatMessage[] = [];

  draftMessage = '';

  private msgSub?: Subscription;

  aiQuestion = '';
  aiAnswer: string | null = null;
  aiLoading = false;
  aiError: string | null = null;

  constructor(
    private userService: UserService,
    private chatService: ChatMessageService
  ) { }

  ngOnInit(): void {
    this.loadUsers();

    this.currentUser = this.userService.getCurrentUser();
    this.currentUserRole = this.userService.getRole() as 'admin' | 'client';

    if (!this.currentUser || !this.currentUserRole) {
      console.error('No current user / role found, chat cannot connect.');
      return;
    }

    this.chatService.connect(this.currentUser.id!, this.currentUserRole);

    this.msgSub = this.chatService.onMessage().subscribe(raw => {

      const mapped = new ChatMessage(
        raw.id,
        Number(raw.sender),
        Number(raw.receiver),
        raw.text,
        new Date(raw.date)
      );

      this.messages.push(mapped);

      if (mapped.sender === 0 && mapped.receiver === this.currentUserId) {
        this.aiLoading = false;
        this.aiError = null;
        this.aiAnswer = mapped.text;
      }
    });
  }

  ngOnDestroy(): void {
    this.msgSub?.unsubscribe();
  }

  private loadUsers() {
    this.userService.getAll().subscribe(
      (users) => {
        this.clients = users;
        if (this.isAdmin && users.length && !this.selectedClientId) {
          this.selectedClientId = users[0].id!;
          this.clients.splice(this.clients.findIndex(u => u.id === this.adminId), 1);
        }
      },
      (err) => console.error(err)
    );
  }

  get isAdmin(): boolean {
    return this.currentUserRole === 'admin';
  }

  get currentUserId(): number {
    return this.currentUser!.id!;
  }

  get displayedMessages(): ChatMessage[] {
    if (this.isAdmin) {
      if (!this.selectedClientId) return [];
      return this.messages.filter(m =>
        (m.sender === this.adminId && m.receiver === this.selectedClientId) ||
        (m.sender === this.selectedClientId && m.receiver === this.adminId)
      );
    } else {
      return this.messages.filter(m =>
        (m.sender === this.currentUserId && m.receiver === this.adminId) ||
        (m.sender === this.adminId && m.receiver === this.currentUserId)
      );
    }
  }

  selectClient(user: User) {
    if (!user.id) return;
    this.selectedClientId = user.id;
  }

  sendMessage() {
    const text = this.draftMessage.trim();
    if (!text) return;

    const receiverId = this.isAdmin ? this.selectedClientId : this.adminId;
    if (!receiverId) return;

    this.chatService.send(receiverId, text);
    this.draftMessage = '';
  }

  getSenderLabel(msg: ChatMessage): string {
    if (msg.sender === this.currentUserId) {
      return 'You';
    }

    if (this.isAdmin) {
      const client = this.clients.find(c => c.id === msg.sender);
      return client ? `${client.firstName} ${client.lastName}` : 'Client';
    } else {
      return 'Admin';
    }
  }

  get chatTitle(): string {
    if (this.isAdmin) {
      const client = this.clients.find(c => c.id === this.selectedClientId);
      return client ? `${client.firstName} ${client.lastName}` : 'Select a client';
    } else {
      return 'Admin';
    }
  }

  trackByMsgId(index: number, msg: ChatMessage) {
    return msg.id ?? index;
  }

  trackByUserId(index: number, user: User) {
    return user.id ?? index;
  }

   askAi() {
    const question = this.aiQuestion.trim();
    if (!question) return;

    this.aiLoading = true;
    this.aiError = null;
    this.aiAnswer = null;

    this.chatService.askSupport(question);
  }
}

