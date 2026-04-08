import prompt from "prompt";
import promptQRCode from "../../prompts-schema/prompt-schema-qrcode.js";
import handleQRCode from "./handle.js"

async function createQRCode() {
    prompt.get(promptQRCode, handleQRCode);
    prompt.start();
}

export default createQRCode;