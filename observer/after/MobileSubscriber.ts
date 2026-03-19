import { EventListener } from "./EventListener";

export class MobileSubscriber implements EventListener {
  private mobile: string;
  private ip: string;

  public constructor(mobile: string, ip: string) {
    this.mobile = mobile;
    this.ip = ip;
  }

  public sendNotification = (): void => {
    console.log(
      `Notification sent to ${this.mobile} using mobile way with this ip:${this.ip}`
    );
  };
}
