export class Connection {
  private host: string;
  private username: number;
  private password: number;

  public constructor(host: string, username: number, password: number) {
    this.host = host;
    this.username = username;
    this.password = password;
  }

  public connect(): void {
    console.log("Connect to DB");
  }

  public query(query: string): void {
    console.log("Querying: " + query);
  }
}
