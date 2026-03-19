import { User } from "./User";
/**
 * Use builder when the object have a lot of attribute or expected to scale
 * - with it, if attribute is added/removed, we only need to change the object class and its object builder class
 * - but we dont make any break to already implemented object across the project
 */
export class UserBuilder {
  private firstName: string;

  private lastName: string;
  private age: number;

  private phone: string;
  private address: string;
  private email: string;
  private facebook: string;

  public setFirstName(firstName: string): UserBuilder {
    this.firstName = firstName;
    return this;
  }
  public setLastName(lastName: string): UserBuilder {
    this.lastName = lastName;
    return this;
  }
  public setAge(age: number): UserBuilder {
    this.age = age;
    return this;
  }
  public setPhone(phone: string): UserBuilder {
    this.phone = phone;
    return this;
  }
  public setAddress(address: string): UserBuilder {
    this.address = address;
    return this;
  }
  public setEmail(email: string): UserBuilder {
    this.email = email;
    return this;
  }

  public build(): User {
    return new User(
      this.firstName,
      this.lastName,
      this.age,
      this.phone,
      this.address,
      this.email,
      this.facebook
    );
  }
}
