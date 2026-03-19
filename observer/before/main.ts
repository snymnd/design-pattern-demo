import { RoomEmail } from "./RoomEmail";
import { RoomPhone } from "./RoomPhone";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  /**
   * works fine if we only have one type of subscription.
   * What if then we have another type of subscription that is push notification to mobile phone
   * You need to make The Room the have 2 kind of subscription and handle the logic for each subscription
   */
  private roomEmail = new RoomEmail([
    "yunus@gmai.com",
    "dahyun@gmail.com",
    "siapa@gmail.com",
  ]);
  private roomPhone = new RoomPhone([
    { name: "yunus", ip: "123.123.12" },
    { name: "dahyun", ip: "123.123.123." },
    { name: "siapa", ip: "123.123.123" },
  ]);

  public logging() {
    this.roomEmail.newRoomAvailable();
    this.roomPhone.newRoomAvailable();
  }
}

// call main
main.getInstance().logging();
