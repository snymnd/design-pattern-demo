import { MovementTemplate } from "./MovementTemplate";

export class Running extends MovementTemplate {
  private numberOfMovement: number;
  constructor(numberOfMovement: number) {
    super();
    this.numberOfMovement = numberOfMovement;
  }

  public getMovementTitle(): string {
    return "running";
  }
  public getMovementIcon(): string {
    return "=";
  }
  public getCharacter(): string {
    return "🐢";
  }
  public getNumberOfMovement(): number {
    return this.numberOfMovement;
  }
}
