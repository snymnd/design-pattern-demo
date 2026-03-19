import { Running } from "./Running";
import { Walking } from "./Walking";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  movement1 = new Running(20);
  movement2 = new Walking(20);

  public logging() {
    this.movement1.start();
    this.movement2.start();
  }
}

// call main
main.getInstance().logging();
