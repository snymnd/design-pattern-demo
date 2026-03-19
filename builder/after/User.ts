/**Use UserBuilder to make User object
 * - know, no need to set default value to stop breaking, only when it really neccessary
 */
export class User {
  private firstName: string;
  private lastName: string;
  private age: number;

  private phone: string;
  private address: string;
  private email: string;
  private facebook: string;

  public constructor(
    firstName: string,
    lastName: string,
    age: number,
    phone: string,
    address: string,
    email: string,
    facebook: string
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.phone = phone;
    this.address = address;
    this.email = email;
    this.facebook = facebook;
  }

  public getFirstName(): string {
    return this.firstName;
  }
  public getLastName(): string {
    return this.lastName;
  }
  public getAge(): number {
    return this.age;
  }
  public getPhone(): string {
    return this.phone;
  }
  public getaddress(): string {
    return this.address;
  }
  public getEmail(): string {
    return this.email;
  }
}
