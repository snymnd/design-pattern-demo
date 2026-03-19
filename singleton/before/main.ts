import { Store } from "./Store";
import { User } from "./User";

/**
 * Seems to have no problem, but the problem is that the connection is created every time User and Store call saveToDb.
 * If we have 1000 User and Store instances, we will have 1000 connections.
 * it will cause a performance issue on database server
 */
class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  private user = new User("john", 30);
  private store = new Store("storeA", this.user.getUserName());

  public logging() {
    console.log(this.user.saveToDB());
    console.log(this.store.saveToDB());
  }
}

main.getInstance().logging();
