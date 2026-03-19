import { Book } from "./Book";
import { Clothes } from "./Clothes";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  static productList: Array<Object> = [];

  public logging() {
    main.productList.push(new Clothes("Winter Jacket", "Prado"));
    main.productList.push(new Clothes("Summer Jacket", "Balenciano"));
    main.productList.push(new Clothes("Autum Jacket", "Zoro"));

    main.productList.push(new Book("Halli Pottel", "Jk Rolling in the Deep"));
    main.productList.push(new Book("Suka suka", "Andrea Hitaro"));
    main.productList.push(new Book("Narumo", "Masih Moto Hore"));

    main.productList.forEach((product) => {
      // Need to check the product instance every time, problem came when the products are various
      if (product instanceof Clothes) {
        console.log(product.getName() + " made by " + product.getBrand());
      } else if (product instanceof Book) {
        console.log(product.getName() + " authored by " + product.getAuthor());
      }
    });
  }
}

// call main
main.getInstance().logging();
