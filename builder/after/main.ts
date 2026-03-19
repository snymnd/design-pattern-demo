import { UserBuilder } from "./UserBuilder";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  user1 = new UserBuilder().setFirstName("hasan").setAge(20).build();

  user2 = new UserBuilder()
    .setFirstName("bahri")
    .setAge(30)
    .setEmail("email 2")
    .build();

  public logging() {
    console.log(this.user1.getFirstName() + "-" + this.user2.getFirstName());
  }
}

main.getInstance().logging();
