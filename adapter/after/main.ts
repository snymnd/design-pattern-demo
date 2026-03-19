import { Book } from "../before/Book";
import { BookCatalogAdapter } from "./BookCatalogAdapter";
import { CatalogAdapter } from "./CatalogAdapter";
import { Clothes } from "./Clothes";
import { ClothesCatalogAdapter } from "./ClothesCatalogAdapter";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  // type of product list become CatalogAdapter
  static productList: Array<CatalogAdapter> = [];

  public logging() {
    // adjust the product list to use the adapter
    main.productList.push(
      new ClothesCatalogAdapter(new Clothes("Winter Jacket", "Prado"))
    );
    main.productList.push(
      new ClothesCatalogAdapter(new Clothes("Summer Jacket", "Balenciano"))
    );
    main.productList.push(
      new ClothesCatalogAdapter(new Clothes("Autum Jacket", "Zoro"))
    );
    main.productList.push(
      new BookCatalogAdapter(new Book("Halli Pottel", "Jk Rolling in the Deep"))
    );

    main.productList.push(
      new BookCatalogAdapter(new Book("Suka suka", "Andrea Hitaro"))
    );
    main.productList.push(
      new BookCatalogAdapter(new Book("Naromo", "Masi Moto Hore 2"))
    );

    main.productList.forEach((product) => {
      // no need to use if else checking anymore
      console.log(product.getProductTitle());

      // if (product instanceof Clothes) {
      //   console.log(product.getName() + " made by " + product.getBrand());
      // } else if (product instanceof Book) {
      //   console.log(product.getName() + " authored by " + product.getAuthor());
      // }
    });
  }
}

// call main
main.getInstance().logging();
