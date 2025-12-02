export class ChatMessage {
  id: number | undefined;
  sender: number;
  receiver: number;
  text: string;
  date?: Date;

  constructor(id: number | undefined, sender: number, receiver: number, text: string, date: Date) {
    this.id = id;
    this.sender = sender;
    this.receiver = receiver;
    this.text = text;
    this.date = date;
  }
}
