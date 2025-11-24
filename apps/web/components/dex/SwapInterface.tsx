'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowDown, Settings } from 'lucide-react';

export default function SwapInterface() {
  const [sellAmount, setSellAmount] = useState('');
  const [buyAmount, setBuyAmount] = useState('');

  return (
    <Card className="w-full max-w-md mx-auto bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle>Swap</CardTitle>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-4">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-slate-500">You pay</span>
            <span className="text-sm text-slate-500">Balance: 0 ETH</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="0"
              value={sellAmount}
              onChange={(e) => setSellAmount(e.target.value)}
              className="bg-transparent text-3xl font-medium outline-none w-full"
            />
            <Button variant="outline" className="rounded-full font-bold">
              ETH
            </Button>
          </div>
        </div>

        <div className="flex justify-center -my-2 relative z-10">
          <div className="bg-white dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
            <ArrowDown className="h-4 w-4" />
          </div>
        </div>

        <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-4">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-slate-500">You receive</span>
            <span className="text-sm text-slate-500">Balance: 0 USDC</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="0"
              value={buyAmount}
              onChange={(e) => setBuyAmount(e.target.value)}
              className="bg-transparent text-3xl font-medium outline-none w-full"
            />
            <Button variant="outline" className="rounded-full font-bold">
              USDC
            </Button>
          </div>
        </div>

        <Button className="w-full text-lg py-6 font-bold" size="lg">
          Connect Wallet
        </Button>
      </CardContent>
    </Card>
  );
}
