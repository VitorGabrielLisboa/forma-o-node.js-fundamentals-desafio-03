import chalk from "chalk";
const urlRegex =
  /[(http(s)?):\/\/(www\.)?a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/i;
const choicePrompt = [
  {
    type: "list",
    name: "choice",
    message: chalk.bold("What you want to do ?"),
    choices: [
      { name: "Create Qr-Code", value: "qrcode" },
      { name: "Create Password", value: "password" },
      { name: chalk.red.bold("Exit"), value: "exit" },
    ],
  },
];

const imageOrTerminalPrompt = [
  {
    type: "input",
    name: "link",
    message: "Inform the url",
    validate: (value) => {
      return urlRegex.test(value) ? true : chalk.red("Invalid URL");
    },
  },
  {
    type: "list",
    name: "choice",
    message: chalk.bold("Type of Qr-Code:"),
    choices: [
      { name: "Image", value: "image" },
      { name: "Terminal", value: "terminal" },
    ],
  },
];

export { choicePrompt, imageOrTerminalPrompt };
