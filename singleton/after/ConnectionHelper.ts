import { Connection } from "./Connection";

/**
 * Singleton class to manage connection to database
 * This class will make sure that only one connection object is created and reused.
 */
export class ConnectionHelper {
  private static connection: Connection;

  public static getConnect(): Connection {
    if (!this.connection) {
      console.log("-> first instance connection created");
      this.connection = new Connection("localhost", 123, 123);
    } else {
      console.log("-> Reused connection instance", this.connection);
    }

    return this.connection;
  }
}
