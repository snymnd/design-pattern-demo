import { EventListener } from "./EventListener";

// publisher
export class NotificationService {
  private subscribers: Array<EventListener>;

  public constructor() {
    this.subscribers = [];
  }

  public subscribe(subscriber: EventListener): void {
    this.subscribers.push(subscriber);
  }

  public unSubscriber(subscriber: EventListener): void {
    this.subscribers = this.subscribers.filter((sub) => sub !== subscriber);
  }

  public notifySubscribers(): void {
    this.subscribers.forEach((subscriber) => subscriber.sendNotification());
  }
}
