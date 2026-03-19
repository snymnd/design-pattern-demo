export class Folder {
  private folderName: string;

  public constructor(folderName: string) {
    this.folderName = folderName;
  }

  public getFolderName(): string {
    return this.folderName;
  }
  public setFolderName(folderName: string): void {
    this.folderName = folderName;
  }
}
