import { EmailSubscriber } from "./EmailSubscriber";
import { MobileSubscriber } from "./MobileSubscriber";
import { Room } from "./Room";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  private Room = new Room();

  public logging() {
    this.Room.getNotificationService().subscribe(
      new EmailSubscriber("dahyun@gmail.com")
    );
    this.Room.getNotificationService().subscribe(
      new EmailSubscriber("yunus@gmail.com")
    );
    this.Room.getNotificationService().subscribe(
      new MobileSubscriber("dahyun", "192.343.523.134")
    );
    this.Room.getNotificationService().subscribe(
      new MobileSubscriber("yunus", "109.234.251.246")
    );

    this.Room.newRoomAvailable();
  }
}

main.getInstance().logging();
