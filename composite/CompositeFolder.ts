import { Folder } from "./Folder";

/**
 * CompositeFolder class to create folders that have subfolders.
 */
export class CompositeFolder extends Folder {
  private folders: Array<Folder>;

  public constructor(folderName: string, folders: Array<Folder>) {
    super(folderName);
    this.folders = folders;
  }

  public getFolders(): Array<Folder> {
    return this.folders;
  }
  public setFolders(folders: Array<Folder>): void {
    this.folders = folders;
  }
}
