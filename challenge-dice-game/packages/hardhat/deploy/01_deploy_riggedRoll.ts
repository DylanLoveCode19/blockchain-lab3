import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGameAddress],
    });

    try {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: ["0x8B9F3e9115B6720161fa286b900357dDd8B6f89c"],
        account: env.namedAccounts.deployer,
      });
    } catch (err) {
      console.log(err);
    }
  },
  { tags: ["RiggedRoll"] },
);
