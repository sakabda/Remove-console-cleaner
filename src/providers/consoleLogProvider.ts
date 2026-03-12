import * as vscode from "vscode";

export class ConsoleLogProvider implements vscode.TreeDataProvider<ConsoleItem> {
  private _onDidChangeTreeData: vscode.EventEmitter<
    ConsoleItem | undefined | void
  > = new vscode.EventEmitter<ConsoleItem | undefined | void>();
  readonly onDidChangeTreeData: vscode.Event<ConsoleItem | undefined | void> =
    this._onDidChangeTreeData.event;

  refresh(): void {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element: ConsoleItem): vscode.TreeItem {
    return element;
  }

  async getChildren(): Promise<ConsoleItem[]> {
    const items: ConsoleItem[] = [];

    const files = await vscode.workspace.findFiles("**/*.{js,ts,jsx,tsx}");

    for (const file of files) {
      const doc = await vscode.workspace.openTextDocument(file);
      const text = doc.getText();

      const regex = /console\.(log|warn|error|debug)\(.*?\)/g;

      const matches = text.match(regex);

      if (matches) {
        items.push(
          new ConsoleItem(
            `${file.path.split("/").pop()} (${matches.length})`,
            file,
          ),
        );
      }
    }

    return items;
  }
}

class ConsoleItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly file: vscode.Uri,
  ) {
    super(label, vscode.TreeItemCollapsibleState.None);

    this.command = {
      command: "vscode.open",
      title: "Open File",
      arguments: [file],
    };
  }
}
