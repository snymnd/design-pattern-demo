export class RoomPhone {
  private subscriber: Array<{ name: string; ip: string }>;
  public constructor(subscribers: Array<{ name: string; ip: string }>) {
    this.subscriber = subscribers;
  }

  public newRoomAvailable(): void {
    console.log("New room available");
    this.subscriber.forEach((subscriber) =>
      console.log(
        `subscriber: ${subscriber.name} with ip: ${subscriber.ip} notified`
      )
    );
  }
}
