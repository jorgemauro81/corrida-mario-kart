const player1 = {
  NOME: "Mario",
  VELOCIDADE: 4,
  MANOBRABILIDADE: 3,
  PODER: 3,
  PONTOS: 0,
};

const player2 = {
  NOME: "Luigi",
  VELOCIDADE: 3,
  MANOBRABILIDADE: 4,
  PODER: 4,
  PONTOS: 0,
};

// Função para simular o lançamento de um dado de 6 lados
async function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock() {
  let random = Math.random();
  let result = "";
  switch (true) {
    case random < 0.33:
      result = "RETA";
      break;

    case random < 0.66:
      result = "CURVA";
      break;

    default:
      result = "CONFRONTO";
  }
  return result;
}

async function logResult(pName, pBlock, pDice, pAttribute) {
  console.log(
    `O ${pName} rolou o 🎲 do bloco ${pBlock} e tirou ${pDice} + ${pAttribute} = ${pDice + pAttribute}`,
  );
}

async function declaraWinner(pPlayer1, pPlayer2) {
  console.log("Resultado Final");

  console.log(`${pPlayer1.NOME}: ${pPlayer1.PONTOS} pontos`);
  console.log(`${pPlayer2.NOME}: ${pPlayer2.PONTOS} pontos`);
  if (pPlayer1.PONTOS > pPlayer2.PONTOS)
    console.log(`\n🏆 O vencedor é ${pPlayer1.NOME}!`);
  else if (pPlayer2.PONTOS > pPlayer1.PONTOS)
    console.log(`\n🏆 O vencedor é ${pPlayer2.NOME}!`);
  else console.log(`\n🤝 Empate!`);
}

async function playRiceEngine(pPlayer1, pPlayer2) {
  for (let i = 1; i <= 5; i++) {
    console.log(`🏁 Rodada nr. ${i}`);
    let block = await getRandomBlock();
    console.log(`Bloco: ${block}`);

    let dice1 = await rollDice();
    let dice2 = await rollDice();

    let totalTstSkill1 = 0;
    let totalTstSkill2 = 0;

    let powerResult1 = 0;
    let powerResult2 = 0;

    if (block === "RETA") {
      totalTstSkill1 = pPlayer1.VELOCIDADE + dice1;
      totalTstSkill2 = pPlayer2.VELOCIDADE + dice2;

      await logResult(pPlayer1.NOME, "Velocidade", dice1, pPlayer1.VELOCIDADE);
      await logResult(pPlayer2.NOME, "Velocidade", dice2, pPlayer2.VELOCIDADE);
    }
    if (block === "CURVA") {
      totalTstSkill1 = pPlayer1.MANOBRABILIDADE + dice1;
      totalTstSkill2 = pPlayer2.MANOBRABILIDADE + dice2;

      await logResult(
        pPlayer1.NOME,
        "Manobrabilidade",
        dice1,
        pPlayer1.MANOBRABILIDADE,
      );
      await logResult(
        pPlayer2.NOME,
        "Manobrabilidade",
        dice2,
        pPlayer2.MANOBRABILIDADE,
      );
    }
    if (block === "CONFRONTO") {
      powerResult1 = pPlayer1.PODER + dice1;
      powerResult2 = pPlayer2.PODER + dice2;
      console.log(`${pPlayer1.NOME} confrontou ${pPlayer2.NOME}`);

      await logResult(pPlayer1.NOME, "Poder", dice1, pPlayer1.PODER);
      await logResult(pPlayer2.NOME, "Poder", dice2, pPlayer2.PODER);
      //?=> Então/Then
      //:=> else/Senão
      powerResult2 -=
        powerResult1 > powerResult2 && powerResult2.PONTOS > 0 ? 1 : 0;

      powerResult1 -=
        powerResult2 > powerResult1 && powerResult1.PONTOS > 0 ? 1 : 0;
      console.log(
        powerResult1 === powerResult2
          ? "Empate no confronto! Ninguém perde pontos."
          : "",
      );

      console.log(
        powerResult1 > powerResult2 && powerResult2.PONTOS > 0
          ? `${pPlayer1.NOME} venceu o confronto!`
          : "",
      );
      console.log(
        powerResult2 > powerResult1 && powerResult1.PONTOS > 0
          ? `${pPlayer2.NOME} venceu o confronto!`
          : "",
      );
    }

    if (totalTstSkill1 > totalTstSkill2) {
      console.log(`✅ ${pPlayer1.NOME} marcou um ponto!`);
      pPlayer1.PONTOS++;
    } else {
      console.log(`✅ ${pPlayer2.NOME} marcou um ponto!`);
      pPlayer2.PONTOS++;
    }

    console.log("------------------------------------------");
  }
}
// async function main() {
//     console.log("Hello boy");

// }

// main();

//função auto invocada
(async function main() {
  // \n=> quebra de linha
  // \t=> tabulação
  // window + ponto(.) => emojis
  console.log(
    `🏁🚦 🚨 Corrida em ${player1.NOME} vs ${player2.NOME} começando...\n`,
  );
  await playRiceEngine(player1, player2);
  await declaraWinner(player1, player2);
})();
