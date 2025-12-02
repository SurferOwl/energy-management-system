// high-consumption-notification.component.ts
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription, timer } from 'rxjs';
import { User } from 'src/app/entities/user';
import { ChatMessageService, HighConsumptionAlert } from 'src/service/chat-message/chat-message.service';
import { UserService } from 'src/service/user/user.service';

@Component({
  selector: 'app-high-consumption-notification',
  templateUrl: './high-consumption-notification.component.html',
  styleUrls: ['./high-consumption-notification.component.scss']
})
export class HighConsumptionNotificationComponent implements OnInit, OnDestroy {

  alert: HighConsumptionAlert | null = null;
  visible = false;
  private sub?: Subscription;
  private autoHideMs = 8000;
  private currentUser : User | undefined;
  private currentUserRole : 'admin' | 'client' | undefined;

  constructor(private chatService: ChatMessageService, private userService: UserService) {}

  ngOnInit(): void {

    this.currentUser = this.userService.getCurrentUser();
    this.currentUserRole = this.userService.getRole() as 'admin' | 'client';

    this.chatService.connect(this.currentUser!.id!, this.currentUserRole!);

    this.sub = this.chatService.onHighConsumption().subscribe(alert => {
      this.alert = alert;
      this.visible = true;

      timer(this.autoHideMs).subscribe(() => {
        this.visible = false;
      });
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  close() {
    this.visible = false;
  }
}
