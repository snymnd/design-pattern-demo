/**
 * Copy paste from Walking.ts
 */
export class Running {
  private numberOfMovement: number;
  constructor(numberOfMovement: number) {
    this.numberOfMovement = numberOfMovement;
  }

  /** have the same logic with walking
   * Problem: If the logic change, means we need to change both walking and running and
   * other movement with the same logic
   */
  public start(): void {
    console.log("Start running");

    const numberOfMovement = this.numberOfMovement;
    const movement: string[] = [];
    for (let i = 0; i < numberOfMovement; i++) {
      movement.push("=");
    }

    const character = "🐢]";
    console.log(character + movement.join("") + character);
  }
}
