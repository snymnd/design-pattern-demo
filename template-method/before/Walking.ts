export class Walking {
  private numberOfMovement: number;
  constructor(numberOfMovement: number) {
    this.numberOfMovement = numberOfMovement;
  }
  public start(): void {
    console.log("Start walking");

    const numberOfMovement = this.numberOfMovement;
    const movement: string[] = [];

    for (let i = 0; i < numberOfMovement; i++) {
      movement.push("_");
    }

    const character = "🐥]";
    console.log(character + movement.join("") + character);
  }
}
