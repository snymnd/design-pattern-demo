import { CatalogAdapter } from "./CatalogAdapter";
import { Clothes } from "./Clothes";

export class ClothesCatalogAdapter implements CatalogAdapter {
  private clothes: Clothes;

  public constructor(clothes: Clothes) {
    this.clothes = clothes;
  }

  public getProductTitle(): string {
    return this.clothes.getName() + " by " + this.clothes.getBrand();
  }
}
