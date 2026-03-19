import { MovementTemplate } from "./MovementTemolate";

export class Walking extends MovementTemplate {
  private numberOfMovement: number;
  constructor(numberOfMovement: number) {
    super();
    this.numberOfMovement = numberOfMovement;
  }
  // public start(): void {
  //   console.log("Start walking");

  //   const numberOfMovement = 10;
  //   const movement: string[] = [];

  //   for (let i = 0; i < numberOfMovement; i++) {
  //     movement.push("_");
  //   }

  //   const character = "🐥";
  //   console.log(character + movement.join("") + character);
  // }

  public getMovementTitle(): string {
    return "walking";
  }
  public getMovementIcon(): string {
    return "_";
  }
  public getCharacter(): string {
    return "🐥";
  }
  public getNumberOfMovement(): number {
    return this.numberOfMovement;
  }
}
