import Head from "next/head";
import { CardanoWallet, MeshBadge } from "@meshsdk/react";
import { BlockfrostProvider } from "@meshsdk/core";
import { MeshTxBuilder } from "@meshsdk/core";
import { EnableWeb3WalletOptions, Web3Wallet } from "@meshsdk/web3-sdk";

export default function Home() {

  const provider = new BlockfrostProvider('preprodFzYIfO6BdUE1PvHWIiekgYE1ixMa9XF9');

const _options: EnableWeb3WalletOptions = {
  projectId: "15055c39-31c2-41d4-9c08-17efcd51e948",
  networkId: 0, 
  fetcher: provider,
  submitter: provider,
  };
  // const wallet = await Web3Wallet.enable(_options);
// const { cardano, bitcoin } = wallet;

// const tx = new MeshTxBuilder({
//   fetcher: provider,
// });
  function afterConnectedWallet() {
    // do something
  }

  return (
    <div className="bg-gray-900 w-full text-white text-center">
      <Head>
        <title>Mesh App on Cardano</title>
        <meta name="description" content="A Cardano dApp powered my Mesh" />
      </Head>
      <main
        className={`flex min-h-screen flex-col items-center justify-center p-24`}
      >
        <h1 className="text-6xl font-thin mb-20">
          <a href="https://meshjs.dev/" className="text-sky-600">
            Mesh
          </a>{" "}
          Next.js
        </h1>

        <div className="mb-20">
          <CardanoWallet    persist={true} web3Services={{
    networkId: 0,
    fetcher: provider,
    submitter: provider,projectId: "15055c39-31c2-41d4-9c08-17efcd51e948"
  }}/>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 content-center justify-around ">
          <a
            href="https://meshjs.dev/apis"
            className="bg-gray-800 rounded-xl border border-white hover:scale-105 transition max-w-96 p-5 m-5"
          >
            <h2 className="text-2xl font-bold mb-2">Documentation</h2>
            <p className="text-gray-400">
              Our documentation provide live demos and code samples; great
              educational tool for learning how Cardano works.
            </p>
          </a>

          <a
            href="https://meshjs.dev/guides"
            className="bg-gray-800 rounded-xl border border-white hover:scale-105 transition max-w-96  p-5 m-5"
          >
            <h2 className="text-2xl font-bold mb-2">Guides</h2>
            <p className="text-gray-400">
              Whether you are launching a new NFT project or ecommerce store,
              these guides will help you get started.
            </p>
          </a>

          <a
            href="https://meshjs.dev/smart-contracts"
            className="bg-gray-800 rounded-xl border border-white hover:scale-105 transition max-w-96 p-5 m-5 md:mx-auto lg:mx-5 md:col-span-2 lg:col-span-1 "
          >
            <h2 className="text-2xl font-bold mb-2">Smart Contracts</h2>
            <p className="text-gray-400">
              Open-source smart contracts, complete with documentation, live
              demos, and end-to-end source code.
            </p>
          </a>
        </div>
      </main>
      <footer className="p-8 border-t border-gray-300 flex justify-center">
        <MeshBadge isDark={true} />
      </footer>
    </div>
  );
}
