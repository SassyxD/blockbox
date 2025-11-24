import ContractBuilder from '@/components/builder/ContractBuilder';
import SwapInterface from '@/components/dex/SwapInterface';
import BridgeInterface from '@/components/dex/BridgeInterface';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8 pt-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex mb-8">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          BlockBox Builder
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <ConnectButton />
        </div>
      </div>

      <div className="w-full max-w-6xl">
        <Tabs defaultValue="builder" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="grid w-[400px] grid-cols-3">
              <TabsTrigger value="builder">Builder</TabsTrigger>
              <TabsTrigger value="swap">Swap</TabsTrigger>
              <TabsTrigger value="bridge">Bridge</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="builder">
            <ContractBuilder />
          </TabsContent>
          
          <TabsContent value="swap">
            <div className="py-12">
              <SwapInterface />
            </div>
          </TabsContent>
          
          <TabsContent value="bridge">
            <div className="py-12">
              <BridgeInterface />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
