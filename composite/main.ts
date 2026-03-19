import { CompositeFolder } from "./CompositeFolder";
import { Folder } from "./Folder";

class main {
  public static getInstance(): main {
    return main.instance;
  }

  private static instance: main = new main();

  // static folderList: Array<Folder> = [
  //   new Folder("School"),
  //   new Folder("Music"),
  //   new Folder("Video"),
  // ];

  static folderList: Array<Folder> = [
    // new CompositeFolder("School", [
    //   new Folder("Semester 1"),
    //   new Folder("Semseter 2"),
    // ]),
    new CompositeFolder("Music", [
      new Folder("Pop"),
      new Folder("Rock"),
      new Folder("Jazz"),
    ]),
    new CompositeFolder("Video", [new Folder("Action"), new Folder("Drama")]),
    new CompositeFolder("School", [
      new CompositeFolder("Semester 1", [
        new Folder("Math"),
        new Folder("Science"),
      ]),
      new CompositeFolder("Semseter 2", [
        new CompositeFolder("History", [
          new Folder("Japan Colonial"),
          new Folder("World War 2"),
          new Folder("Netherlands Colonial"),
        ]),
        new Folder("Geography"),
      ]),
    ]),
  ];

  // public logging() {
  //   main.folderList.forEach((folder) => {
  //     console.log(folder.getFolderName());
  //   });
  // }

  public logging() {
    main.folderList.forEach((folder) => {
      this.logFolderList(folder);
    });
  }

  private logFolderList(folder: Folder, deep: number = 0) {
    const spacer = Array(deep).fill("-").join("");

    console.log([...spacer] + folder.getFolderName());

    if (folder instanceof CompositeFolder) {
      const folders: CompositeFolder = folder;

      folders.getFolders().forEach((folder) => {
        this.logFolderList(folder, deep + 1);
      });
    }
  }
}

// call main
main.getInstance().logging();
