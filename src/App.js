import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Crown, Wallet, Gift, ChevronRight, ShieldCheck, Play, Lock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// --- Mock data
const GAMES = [
  { id: "demo_dice", name: "Dice Demo", category: "Demo", rtp: 98.5, volatility: "Média", minBet: 0.01, tags: ["Demo", "Provably Fair"], image: "https://images.unsplash.com/photo-1542060748-10c28b62716a?auto=format&fit=crop&w=1200&q=60" },
];

// Utility formatters
const fMoney = (n, currency = "USD") => new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(n);

export default function InvestBet() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [ageOk, setAgeOk] = useState(false);
  const [showKYC, setShowKYC] = useState(false);
  const [demoResult, setDemoResult] = useState(null);
  const [vaultBalance, setVaultBalance] = useState(0);
  const [depositAmount, setDepositAmount] = useState(0);
  const [currency, setCurrency] = useState("BRL");

  // Contas demo para influenciadores
  const [demoAccounts, setDemoAccounts] = useState([
    { username: "InfluencerDemo1", balance: 1000 },
    { username: "InfluencerDemo2", balance: 1500 },
    { username: "InfluencerDemo3", balance: 2000 },
  ]);
  const [currentDemo, setCurrentDemo] = useState(demoAccounts[0]);

  // Auto-staking reward: 0.1% por 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      if (vaultBalance > 0) {
        setVaultBalance(prev => parseFloat((prev * 1.001).toFixed(2)));
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [vaultBalance]);

  useEffect(() => {
    if (!ageOk) document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, [ageOk]);

  const filtered = useMemo(() => {
    let list = GAMES.filter(g => (
      (category === "All" || g.category === category) &&
      (g.name.toLowerCase().includes(search.toLowerCase()))
    ));
    if (sort === "rtp_desc") list = list.sort((a,b) => b.rtp - a.rtp);
    if (sort === "rtp_asc") list = list.sort((a,b) => a.rtp - b.rtp);
    return list;
  }, [search, category, sort]);

  const rollDice = () => {
    const roll = Math.random();
    setDemoResult(roll > 0.5 ? "Vitória" : "Derrota");
    setCurrentDemo(prev => ({...prev, balance: parseFloat((prev.balance + (roll > 0.5 ? 50 : -50)).toFixed(2))}));
  };

  const depositVault = () => {
    if (depositAmount > 0) {
      setVaultBalance(vaultBalance + parseFloat(depositAmount));
      setDepositAmount(0);
      alert(`Depósito realizado! Recompensas de staking estão ativas em ${currency}.`);
    }
  };

  const switchDemoAccount = (index) => {
    setCurrentDemo(demoAccounts[index]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 via-red-950 to-black text-white relative">
      {/* Mascote Dragãozinho */}
      <motion.img
        src="https://i.imgur.com/6XxT5fB.png"
        alt="Dragão Mascote"
        className="absolute bottom-5 right-5 w-24 h-24 pointer-events-none"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Top Bar */}
      <header className="sticky top-0 z-50 backdrop-blur bg-red-900/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-yellow-400 to-red-500 grid place-items-center shadow-lg">
              <Crown className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xl font-bold leading-none">InvestBet</p>
              <p className="text-xs text-white/60 leading-none">Cassino Oficial</p>
            </div>
          </div>
        </div>
      </header>

      {/* Demo Account Section */}
      <section className="max-w-7xl mx-auto px-4 pt-10">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white/10 border-white/20 rounded-2xl p-4 flex flex-col gap-4">
            <h2 className="text-xl font-bold">Contas Demo de Influenciadores</h2>
            <div className="flex gap-2">
              {demoAccounts.map((acc, idx) => (
                <Button key={acc.username} onClick={() => switchDemoAccount(idx)} className="rounded-2xl">
                  {acc.username}
                </Button>
              ))}
            </div>
            <p className="text-white/80">Conta atual: <b>{currentDemo.username}</b></p>
            <p className="text-white/80">Saldo: <b>{fMoney(currentDemo.balance, currency)}</b></p>
            <Button onClick={rollDice} className="rounded-2xl w-full"><Play className="w-4 h-4 mr-2"/> Rolar Dice Demo</Button>
            {demoResult && <p className="mt-2 text-lg font-semibold">Resultado: {demoResult}</p>}
          </Card>

          <Card className="bg-white/10 border-white/20 rounded-2xl p-6 text-center">
            <h3 className="font-bold mb-3">💰 Cofre de Recompensas</h3>
            <Input type="number" placeholder="Quantidade para depositar" value={depositAmount} onChange={(e)=>setDepositAmount(e.target.value)} className="mb-3 bg-white/10 border-white/20 text-black" />
            <Button onClick={depositVault} className="rounded-2xl w-full">Depositar</Button>
            <p className="mt-3 text-white/80">Saldo no cofre: {fMoney(vaultBalance, currency)} (+0.1% a cada 5s)</p>
          </Card>
        </div>
      </section>
    </div>
  );
}
