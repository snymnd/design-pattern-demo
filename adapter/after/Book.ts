export class Book {
  private name: string;
  private author: string;

  public constructor(name: string, author: string) {
    this.name = name;
    this.author = author;
  }

  // gettter
  public getName(): string {
    return this.name;
  }
  public getAuthor(): string {
    return this.author;
  }
}
