const vscode = require("vscode");

const HANDLED_KEY = "handled";

async function activate(context) {
  if (!vscode.workspace.workspaceFolders?.length) return;
  if (context.workspaceState.get(HANDLED_KEY)) return;
  await vscode.commands.executeCommand("aichat.close-sidebar");
  await context.workspaceState.update(HANDLED_KEY, true);
}

module.exports = { activate };
