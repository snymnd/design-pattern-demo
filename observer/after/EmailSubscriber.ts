import { EventListener } from "./EventListener";

export class EmailSubscriber implements EventListener {
  private email: string;

  public constructor(email: string) {
    this.email = email;
  }

  public sendNotification = (): void => {
    console.log(`Notification sent to ${this.email} using email way`);
  };
}
