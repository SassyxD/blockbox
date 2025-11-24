'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRightLeft, Settings } from 'lucide-react';

export default function BridgeInterface() {
  const [amount, setAmount] = useState('');

  return (
    <Card className="w-full max-w-md mx-auto bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle>Bridge</CardTitle>
        <Button variant="ghost" size="icon">
          <Settings className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-between items-center gap-4">
          <div className="flex-1 p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500 mb-1">From</div>
            <div className="font-bold text-lg">Ethereum</div>
          </div>
          <div className="flex items-center justify-center">
            <ArrowRightLeft className="h-5 w-5 text-slate-400" />
          </div>
          <div className="flex-1 p-4 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <div className="text-xs text-slate-500 mb-1">To</div>
            <div className="font-bold text-lg">Optimism</div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-100 dark:bg-slate-800 p-4">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-slate-500">You send</span>
            <span className="text-sm text-slate-500">Balance: 0 ETH</span>
          </div>
          <div className="flex items-center gap-4">
            <input
              type="number"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-transparent text-3xl font-medium outline-none w-full"
            />
            <Button variant="outline" className="rounded-full font-bold">
              ETH
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Bridge Fee</span>
            <span>0.001 ETH</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Estimated Time</span>
            <span>~15 mins</span>
          </div>
        </div>

        <Button className="w-full text-lg py-6 font-bold" size="lg">
          Connect Wallet
        </Button>
      </CardContent>
    </Card>
  );
}
