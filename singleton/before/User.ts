import { Connection } from "./Connection";

export class User {
  private name: string;
  private age: number;

  public constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  public saveToDB(): void {
    const connection = new Connection("localhost", 123, 123);
    connection.connect();
    connection.query(
      "INSERT INTO user (name, age) VALUES ('" +
        this.name +
        "', " +
        this.age +
        ")"
    );
  }

  public getUserName(): string {
    return this.name;
  }
}
