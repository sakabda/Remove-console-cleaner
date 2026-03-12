import * as vscode from "vscode";
import { ConsoleLogProvider } from "./providers/consoleLogProvider";

export function activate(context: vscode.ExtensionContext) {
  const removeLogsCommand = vscode.commands.registerCommand(
    "smart-console-cleaner.removeConsoleLogs",
    async () => {
      const editor = vscode.window.activeTextEditor;

      if (!editor) {
        vscode.window.showErrorMessage("No active editor found.");
        return;
      }

      const document = editor.document;
      const text = document.getText();

      const regex = /console\.(log|warn|error|debug)\(.*?\);?/g;

      const matches = text.match(regex);

      if (!matches || matches.length === 0) {
        vscode.window.showInformationMessage("No console logs found.");
        return;
      }

      const newText = text.replace(regex, "");

      const fullRange = new vscode.Range(
        document.positionAt(0),
        document.positionAt(text.length),
      );

      const edit = new vscode.WorkspaceEdit();
      edit.replace(document.uri, fullRange, newText);

      await vscode.workspace.applyEdit(edit);

      vscode.window.showInformationMessage(
        `Removed ${matches.length} console logs`,
      );
    },
  );

  context.subscriptions.push(removeLogsCommand);
  const consoleProvider = new ConsoleLogProvider();

  vscode.window.registerTreeDataProvider("consoleLogView", consoleProvider);
}

export function deactivate() {}
