import { User } from "./User";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  // user1 = new User("john", 30, "1312313", "asdasd", "email");
  // user2 = new User("john", 30);
  user3 = new User("john", "doe", 30, "123-456-7890", "asdasd");

  public logging() {
    console.log(this.user3.getFirstName() + "-" + this.user3.getFirstName());
  }
}

// call main
main.getInstance();
