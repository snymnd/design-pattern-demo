/** every time when new attribute is added, we need to:
 * - add it to the constructor
 * - adjust all already implemented User class instances because of diferences on constructor parameter
 * - giving default value to the new attribute in the constructor to avoid breaking the code can be a temporary solution, but not the exact one
 * - what if we user that have no 'lastName' or 'phone number'? we dont want to store it as empty string
 *
 * - and the problem goes on and on
 * */
export class User {
  private firstName: string;
  private lastName: string;
  private age: number;

  private phone: string;
  private address: string;
  private email: string;

  public constructor(
    firstName: string,
    lastName: string = "",
    age: number,

    // phone: string
    phone: string,

    address: string,
    email: string = ""
  ) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.phone = phone;
    this.address = address;
    this.email = email;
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
  // public getaddress(): string {
  //   return this.address;
  // }
}
