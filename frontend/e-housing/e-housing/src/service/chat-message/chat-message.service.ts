import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable, Subject } from 'rxjs';
import { ChatMessage } from '../../app/entities/chatMessage';

export interface HighConsumptionAlert {
  deviceId: number;
  measurementW: number;
  maxConsumption: number;
  timestamp: string;
}

@Injectable({ providedIn: 'root' })
export class ChatMessageService {
  private socket!: Socket;
  private messages$ = new Subject<any>();
  private highConsumption$ = new Subject<HighConsumptionAlert>();

  connect(userId: number, role: 'admin' | 'client') {
    if (this.socket) return;

    this.socket = io('http://customer.ehousing.local', {
      transports: ['websocket'],
      auth: { userId, role }
    });

    this.socket.on('connect', () =>
      console.log('Connected to Socket.IO server!')
    );
    this.socket.on('connect_error', err =>
      console.error('Connection error:', err.message)
    );
    this.socket.on('disconnect', () =>
      console.warn('Disconnected from Socket.IO')
    );

    this.socket.on('chat:message', (msg: any) => {
      console.log('Incoming message via socket:', msg);
      this.messages$.next(msg);
    });

    this.socket.on('alert:high-consumption', (payload: HighConsumptionAlert) => {
      console.log('High consumption alert via socket:', payload);
      this.highConsumption$.next(payload);
    });
  }

  send(to: number, content: string) {
    if (!this.socket) {
      console.warn('Socket not connected');
      return;
    }
    this.socket.emit('chat:send', { to, content });
  }

  onMessage(): Observable<any> {
    return this.messages$.asObservable();
  }

   askSupport(question: string) {
    if (!this.socket) {
      console.warn('Socket not connected');
      return;
    }
    this.socket.emit('support:ask', { question });
  }

  onHighConsumption(): Observable<HighConsumptionAlert> {
    return this.highConsumption$.asObservable();
  }
}
