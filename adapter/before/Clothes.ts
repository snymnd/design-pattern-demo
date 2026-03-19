export class Clothes {
  private name: string;
  private brand: string;

  public constructor(name: string, brand: string) {
    this.name = name;
    this.brand = brand;
  }

  // gettter
  public getName(): string {
    return this.name;
  }
  public getBrand(): string {
    return this.brand;
  }
}
