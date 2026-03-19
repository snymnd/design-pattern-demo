import { Store } from "./Store";
import { User } from "./User";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  private user = new User("john", 30);
  private store = new Store("storeA", this.user.getUserName());

  public logging() {
    this.user.saveToDB();
    this.store.saveToDB();
  }
}

main.getInstance().logging();
