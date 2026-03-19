import { Book } from "../before/Book";
import { CatalogAdapter } from "./CatalogAdapter";

export class BookCatalogAdapter implements CatalogAdapter {
  private book: Book;

  public constructor(book: Book) {
    this.book = book;
  }

  public getProductTitle(): string {
    return this.book.getName() + " authored by " + this.book.getAuthor();
  }
}
