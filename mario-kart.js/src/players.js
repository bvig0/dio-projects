import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
const rl = readline.createInterface({ input, output });

// personagens:
const mario = {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
    pontos: 0
}
const peach = {
    nome: "Peach",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
    pontos: 0
}
const yoshi = {
    nome: "Yoshi",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 3,
    pontos: 0
}
const bowser = {
    nome: "Bowser",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0
}
const luigi = {
    nome: "Luigi",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 4,
    pontos: 0
}
const donkeyKong = {
    nome: "Donkey Kong",
    velocidade: 2,
    manobrabilidade: 2,
    poder: 5,
    pontos: 0
}

async function choosePlayer() {
    let character;
    console.log("\n1-Mario | 2-Peach | 3-Yoshi \n4-Bowser | 5-Luigi | 6-Donkey Kong");
    let op = Number(await rl.question("Digite o número correspondente ao personagem para selecionar ele: "));
    switch (op) {
        case 1: character = mario; break;
        case 2: character = peach; break;
        case 3: character = yoshi; break;
        case 4: character = bowser; break;
        case 5: character = luigi; break;
        case 6: character = donkeyKong; break;
        default: console.log("Opção inválida.");
            return choosePlayer(); // tenta de novo
    }
    console.log(`${character.nome} foi escolhido!`);
    return character;
}

export { choosePlayer };