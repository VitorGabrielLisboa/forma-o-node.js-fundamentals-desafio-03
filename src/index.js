import inquirer from "inquirer";
import chalk from "chalk";

import logSymbols from "log-symbols";

import { choicePrompt } from "./prompts/prompt.js";
import { createQRCode } from "./services/qr-code/create.js";
import createPassword from "./services/password/create.js";

async function main() {
  const { choice } = await inquirer.prompt(choicePrompt);

  switch (choice) {
    case "qrcode":
      await createQRCode();
      break;
    case "password":
      await createPassword();
      break;
    case "exit":
      console.log(`${chalk.green("Bye bye")}`);
  }
}

await main();
