export abstract class MovementTemplate {
  // public final start
  start(): void {
    console.log("Start " + this.getMovementTitle());

    const movement: string[] = [];
    for (let i = 0; i < this.getNumberOfMovement(); i++) {
      movement.push(this.getMovementIcon());
    }

    const character = this.getCharacter() + "]";
    console.log(character + movement.join("") + character);
  }

  public abstract getMovementTitle(): string;
  public abstract getMovementIcon(): string;
  public abstract getCharacter(): string;
  public abstract getNumberOfMovement(): number;
}
