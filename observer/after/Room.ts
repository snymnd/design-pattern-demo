import { NotificationService } from "./NotificationService";

export class Room {
  private NotificationService;

  public constructor() {
    this.NotificationService = new NotificationService();
  }

  public newRoomAvailable(): void {
    console.log("New room available");
    this.NotificationService.notifySubscribers();
  }

  public getNotificationService(): NotificationService {
    return this.NotificationService;
  }
}
