import inquirer from "inquirer";
import { imageOrTerminalPrompt } from "../../prompts/prompt.js";
import handle from "./handle.js";

async function createQRCode() {
  const { choice, link } = await inquirer.prompt(imageOrTerminalPrompt);
  handle(link, choice);
}

export { createQRCode };
