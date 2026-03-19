import { ConnectionHelper } from "./ConnectionHelper";

export class Store {
  private storeName: string;
  private owner: string;

  public constructor(storeName: string, owner: string) {
    this.storeName = storeName;
    this.owner = owner;
  }

  public saveToDB(): void {
    // const connection = new Connection("localhost", 123, 123);
    const connection = ConnectionHelper.getConnect();
    connection.connect();
    connection.query(
      "INSERT INTO store (storeName, owner) VALUES ('" +
        this.storeName +
        "', " +
        this.owner +
        ")"
    );
  }
}
