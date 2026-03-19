export class RoomEmail {
  private subscriber: String[];
  public constructor(subscribers: string[]) {
    this.subscriber = subscribers;
  }

  public newRoomAvailable(): void {
    console.log("New room available");
    this.subscriber.forEach((subscriber) =>
      console.log(`subscriber: ${subscriber} notified`)
    );
  }
}
