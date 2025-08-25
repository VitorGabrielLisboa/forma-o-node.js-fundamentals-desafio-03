import qr from "qrcode-terminal";
import chalk from "chalk";

async function handle(url, choice) {
  const qrType = choice === "terminal" ? true : false;
  console.log(qrType);
  qr.generate(url, { small: qrType }, (qrcode) => {
    console.log(chalk.green("QR-Code successfully generated "));
    console.log(qrcode);
  });
}

export default handle;
