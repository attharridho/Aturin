/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  BarChart3, 
  Plus, 
  User, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle2, 
  Info,
  ChevronRight,
  TrendingDown,
  ShoppingBag,
  Coffee,
  Car,
  Heart,
  Gamepad2,
  BookOpen,
  PieChart as PieChartIcon,
  Zap,
  Bike,
  Lightbulb,
  UtensilsCrossed,
  Bus,
  Gamepad,
  Sparkles,
  Search,
  AlertTriangle,
  GlassWater,
  CupSoda
} from 'lucide-react';
import { INITIAL_EXPENSES, CURRENT_BALANCE, MONTHLY_BUDGET } from './data';
import { Expense, AIInsight, Category } from './types';
import { cn, formatCurrency } from './lib/utils';
import { getAIInsights, getPrediction } from './services/aiService';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

// --- Components ---

const AppLogo = ({ size = "sm" }: { size?: "sm" | "lg" }) => (
  <div className={cn(
    "bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0",
    size === "sm" ? "w-6 h-6 rounded-lg" : "w-16 h-16 rounded-2xl shadow-xl shadow-primary/10"
  )}>
    <Zap className={cn(
      "text-white fill-current",
      size === "sm" ? "w-3.5 h-3.5" : "w-8 h-8"
    )} />
  </div>
);

const Header = ({ title }: { title: string }) => (
  <div className="px-5 pt-8 pb-3 flex justify-between items-center bg-white/50 backdrop-blur-sm sticky top-0 z-50">
    <div className="flex items-center gap-2">
      <AppLogo size="sm" />
      <h1 className="text-sm font-extrabold text-primary uppercase tracking-tight">Aturin</h1>
    </div>
    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
      <User className="w-4 h-4 text-primary" />
    </div>
  </div>
);

const BottomNav = ({ activeTab, onTabChange }: { activeTab: string, onTabChange: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'insights', icon: BarChart3, label: 'Insights' },
    { id: 'add', icon: Plus, label: 'Add', isAction: true },
    { id: 'prediction', icon: TrendingUp, label: 'Future' },
    { id: 'profile', icon: User, label: 'Me' }
  ];

  return (
    <div className="tab-bar-sleek shrink-0">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "flex flex-col items-center justify-center transition-all duration-300 w-12",
            activeTab === tab.id ? "text-primary" : "text-text-muted"
          )}
        >
          <div className={cn(
            "w-5 h-5 rounded-md mb-1 flex items-center justify-center transition-all",
            activeTab === tab.id ? (tab.isAction ? "bg-accent" : "bg-primary") : "bg-slate-100"
          )}>
            <tab.icon className={cn(
              "w-3.5 h-3.5",
              activeTab === tab.id ? (tab.isAction ? "text-text-main" : "text-white") : "text-slate-400"
            )} />
          </div>
          <span className="text-[9px] font-bold uppercase tracking-tight">{tab.label}</span>
        </button>
      ))}
    </div>
  );
};

// --- Screens ---

const Dashboard = ({ expenses, balance, insights }: { expenses: Expense[], balance: number, insights: AIInsight[], key?: string }) => {
  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const progress = (totalSpent / MONTHLY_BUDGET) * 100;

  const categoryIcons: Record<string, any> = {
    Food: Coffee,
    Transport: Car,
    Shopping: ShoppingBag,
    Entertainment: Gamepad2,
    Health: Heart,
    Education: BookOpen,
    Other: Info
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="px-5 pb-8 space-y-5"
    >
      {/* Balance Card */}
      <div className="sleek-balance-card">
        <p className="text-[10px] font-bold uppercase tracking-wider opacity-60">Balance</p>
        <h2 className="text-2xl font-bold tracking-tight">{formatCurrency(balance)}</h2>
        
        <div className="mt-4 space-y-1">
          <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-secondary rounded-full"
            />
          </div>
          <div className="flex justify-between text-[8px] font-bold opacity-60">
             <span>USED {formatCurrency(totalSpent)}</span>
             <span>LIMIT {formatCurrency(MONTHLY_BUDGET)}</span>
          </div>
        </div>
      </div>

      {/* AI Intelligence Bubble */}
      {insights.length > 0 && (
         <div className="ai-bubble-sleek flex items-center gap-2">
           <AlertTriangle className="w-3 h-3 text-danger" /> 
           <span>{insights[0].description}</span>
         </div>
      )}

      {/* Daily Spending Display */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
        <p className="text-[10px] font-bold uppercase text-text-muted mb-1">Daily Spending</p>
        <div className="flex items-baseline gap-2">
           <h3 className="text-xl font-bold">{formatCurrency(expenses[0]?.amount || 0)}</h3>
           <span className="text-[9px] text-text-muted font-medium">Safe limit: {formatCurrency(350000)}</span>
        </div>
      </div>

      {/* Recent Activity */}
      <section className="space-y-3">
        <h3 className="font-bold text-xs uppercase tracking-widest text-text-muted pl-1">Recent Activity</h3>
        <div className="space-y-2">
          {expenses.length > 0 ? expenses.slice(0, 3).map((expense, idx) => {
            const Icon = categoryIcons[expense.category] || Info;
            return (
              <motion.div 
                key={expense.id}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center justify-between p-3 sleek-card hover:bg-slate-50 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center border border-orange-100 italic">
                    <Icon className="w-4 h-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="font-bold text-[11px] leading-tight text-text-main">{expense.description}</p>
                    <p className="text-[9px] text-text-muted font-bold uppercase tracking-tighter opacity-70">{expense.category}</p>
                  </div>
                </div>
                <p className="font-bold text-[11px] text-primary">-{formatCurrency(expense.amount)}</p>
              </motion.div>
            );
          }) : (
            <div className="p-8 text-center border border-dashed border-slate-200 rounded-xl opacity-50 space-y-2">
              <GlassWater className="w-6 h-6 mx-auto text-slate-300" />
              <p className="text-[10px]">No expenses yet.</p>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
};

const AnalyticalInsights = ({ expenses }: { expenses: Expense[], key?: string }) => {
  const chartData = expenses.map(e => ({
    name: e.date.toLocaleDateString('en-US', { weekday: 'short' }),
    amount: e.amount
  })).reverse();

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-5 pb-8 space-y-5"
    >
      <div className="sleek-card p-4 space-y-4">
        <div className="flex items-center gap-2">
           <div className="w-6 h-6 bg-orange-100 rounded text-orange-600 flex items-center justify-center">
             <Coffee className="w-3.5 h-3.5" />
           </div>
           <div>
             <p className="font-bold text-[11px]">Caffeine Leak</p>
             <p className="text-[9px] text-text-muted">Total jajan kopi bulan ini {formatCurrency(840000)}.</p>
           </div>
        </div>
        <div className="flex items-center gap-2">
           <div className="w-6 h-6 bg-blue-100 rounded text-blue-600 flex items-center justify-center">
             <Bike className="w-3.5 h-3.5" />
           </div>
           <div>
             <p className="font-bold text-[11px]">Ride Share Spike</p>
             <p className="text-[9px] text-text-muted">15% higher than last week. Walking is free?</p>
           </div>
        </div>
      </div>

      <div className="sleek-balance-card bg-emerald-700">
        <h4 className="text-[11px] font-bold">Smart Suggestion</h4>
        <p className="text-[9px] mt-1 text-white/80">Batalkan sub "Cloud Music" mu untuk hemat {formatCurrency(120000)}/bln. Jarang dipake kan?</p>
      </div>

      <div className="h-40 sleek-card p-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 8 }} />
            <YAxis hide />
            <Bar dataKey="amount" fill="#0F766E" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

const AddExpense = ({ onAdd }: { onAdd: (expense: Omit<Expense, 'id' | 'date'>) => void, key?: string }) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Food');

  const categories: Category[] = ['Food', 'Transport', 'Shopping', 'Entertainment', 'Health', 'Education', 'Other'];

  const handleSubmit = () => {
    if (!amount || !description) return;
    onAdd({
      amount: parseFloat(amount),
      description,
      category
    });
    setAmount('');
    setDescription('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="px-5 pb-8 space-y-4"
    >
      <div className="text-center py-4">
        <h2 className="text-3xl font-bold text-primary tracking-tight">{formatCurrency(parseFloat(amount) || 0)}</h2>
        <p className="text-[9px] font-bold text-text-muted uppercase">Record It</p>
      </div>

      <div className="flex flex-wrap justify-center gap-1.5">
        {categories.map((cat) => {
           const Icon = cat === 'Food' ? UtensilsCrossed : cat === 'Transport' ? Bus : cat === 'Shopping' ? ShoppingBag : cat === 'Entertainment' ? Gamepad : cat === 'Education' ? BookOpen : Lightbulb;
           return (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={cn(
                "sleek-button px-3 py-1.5 flex items-center gap-1.5",
                category === cat && "bg-primary text-white border-primary shadow-sm"
              )}
            >
              <Icon className="w-3 h-3" />
              <span>{cat}</span>
            </button>
           );
        })}
      </div>

      <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 mt-4 flex items-start gap-2">
        <Sparkles className="w-3 h-3 text-emerald-600 mt-0.5" />
        <div>
          <p className="text-[8px] font-extrabold text-emerald-800 uppercase tracking-widest">Quick Suggestion</p>
          <p className="text-[10px] text-emerald-700">Is this your usual Friday boba? (Tap to confirm)</p>
        </div>
      </div>

      <div className="space-y-3 pt-4">
        <input 
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0"
          className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm font-bold text-center"
        />
        <div className="relative">
          <input 
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What's the tea?"
            className="w-full p-4 pr-10 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold"
          />
          <CupSoda className="w-4 h-4 text-slate-300 absolute right-4 top-1/2 -translate-y-1/2" />
        </div>
        <button 
          onClick={handleSubmit}
          disabled={!amount || !description}
          className="w-full py-4 rounded-xl sleek-button-primary text-[11px] font-extrabold uppercase disabled:opacity-30"
        >
          Confirm Splurge
        </button>
      </div>
    </motion.div>
  );
};

const PredictionScreen = ({ expenses, balance }: { expenses: Expense[], balance: number, key?: string }) => {
  const [prediction, setPrediction] = useState<{ message: string, riskLevel: string } | null>(null);
  const avgDaily = expenses.reduce((a,c) => a+c.amount, 0) / 7; // simplified
  const daysLeft = Math.floor(balance / (avgDaily || 1));

  useEffect(() => {
    getPrediction(balance, avgDaily).then(setPrediction);
  }, [balance, avgDaily]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-5 pb-8 space-y-6"
    >
      <div className="text-center">
        <p className="text-[9px] font-bold text-text-muted uppercase tracking-widest">Exhaustion Projection</p>
        <h2 className="text-2xl font-black text-danger uppercase italic">Oct 24th</h2>
        <div className="flex items-center justify-center gap-1">
          <AlertCircle className="w-3 h-3 text-danger" />
          <p className="text-[10px] font-bold text-danger uppercase italic tracking-tighter">Critical Risk Level</p>
        </div>
      </div>

      <div className="bg-red-50 border-l-4 border-danger p-3 rounded-r-xl">
        <p className="text-[10px] font-extrabold text-red-900 uppercase">Upcoming Spike Detected</p>
        <p className="text-[9px] text-red-800">Tagihan Adobe dalam 2 hari ({formatCurrency(200000)})</p>
      </div>

      <div className="sleek-card p-4">
        <div className="flex items-center gap-1 h-3 mb-2">
           <div className="w-2 h-2 rounded-full bg-primary" />
           <div className="flex-1 h-[1px] bg-slate-200" />
           <div className="w-2 h-2 rounded-full bg-danger" />
           <div className="flex-1 h-[1px] bg-slate-200 border-dashed" />
           <div className="w-2 h-2 rounded-full bg-slate-200" />
        </div>
        <div className="flex justify-between text-[8px] font-bold text-text-muted px-1">
           <span>TODAY</span>
           <span>OCT 24</span>
           <span>NOV 1</span>
        </div>
      </div>

      <div className="h-40 sleek-card p-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={[
            { name: 'T', bal: balance },
            { name: '+2', bal: Math.max(0, balance - avgDaily * 2) },
            { name: '+4', bal: Math.max(0, balance - avgDaily * 4) },
            { name: '+6', bal: Math.max(0, balance - avgDaily * 6) },
          ]}>
            <Line type="monotone" dataKey="bal" stroke="#0F766E" strokeWidth={2} dot={{ r: 3, fill: '#0F766E' }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [balance, setBalance] = useState(CURRENT_BALANCE);
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    // Fresh AI insights on load
    getAIInsights(expenses).then(setInsights);
    
    // Initial friendly check
    if (balance < 4000000) {
      setTimeout(() => setNotification(`Dompet lagi tipis nih! 💸 Hemat ya.`), 1500);
    }
  }, []);

  const handleAddExpense = (newExp: Omit<Expense, 'id' | 'date'>) => {
    const expense: Expense = {
      ...newExp,
      id: Date.now().toString(),
      date: new Date()
    };
    setExpenses([expense, ...expenses]);
    setBalance(prev => prev - expense.amount);
    setActiveTab('home');

    // Real-time alert logic
    if (expense.amount > 500000) {
      setNotification(`Wah jajan gede! 💸 Yakin butuh?`);
    } else if (balance - expense.amount < 1000000) {
      setNotification(`Bahaya! 🚨 Saldo sisa dikit banget.`);
    }

    // Trigger update AI insights in background
    setTimeout(() => {
      getAIInsights([expense, ...expenses]).then(setInsights);
    }, 2000);
  };

  const getTitle = () => {
    switch(activeTab) {
      case 'home': return 'Dashboard';
      case 'insights': return 'Analytics';
      case 'add': return 'Add Splurge';
      case 'prediction': return 'The Oracle';
      case 'profile': return 'My Journey';
      default: return 'Aturin';
    }
  };

  return (
    <div className="min-h-screen bg-bg-frame py-8">
      <div className="phone-container flex flex-col bg-background">
        <div className="h-4 bg-black flex items-center justify-center">
           <div className="w-20 h-4 bg-black rounded-b-xl" />
        </div>
        <Header title={getTitle()} />

        <AnimatePresence>
          {notification && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="px-4 py-2 mx-4 mt-2 sleek-balance-card bg-danger flex items-center justify-between gap-3 sticky top-14 z-[60]"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="w-3 h-3 text-white" />
                <p className="text-[10px] font-bold italic tracking-tight">{notification}</p>
              </div>
              <button onClick={() => setNotification(null)} className="text-white/60">
                <Plus className="w-3 h-3 rotate-45" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
        <main className="flex-1 overflow-y-auto hide-scrollbar pt-2">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <Dashboard key="home" expenses={expenses} balance={balance} insights={insights} />
            )}
            {activeTab === 'insights' && (
              <AnalyticalInsights key="insights" expenses={expenses} />
            )}
            {activeTab === 'add' && (
              <AddExpense key="add" onAdd={handleAddExpense} />
            )}
            {activeTab === 'prediction' && (
              <PredictionScreen key="prediction" expenses={expenses} balance={balance} />
            )}
            {activeTab === 'profile' && (
              <div key="profile" className="px-5 text-center space-y-6 pb-8">
                <div className="flex flex-col items-center gap-3 py-6">
                  <AppLogo size="lg" />
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-tight">@smart_spender_99</h3>
                    <div className="flex items-center justify-center gap-1">
                      <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                      <p className="text-[9px] text-text-muted font-bold tracking-widest italic uppercase">Broke Era</p>
                      <Sparkles className="w-3 h-3 text-primary animate-pulse" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 sleek-card bg-slate-50">
                     <p className="text-[8px] font-black text-secondary uppercase tracking-widest">Streak</p>
                     <p className="text-xl font-bold">5 Days</p>
                  </div>
                  <div className="p-4 sleek-card bg-slate-50">
                     <p className="text-[8px] font-black text-accent uppercase tracking-widest">Rank</p>
                     <p className="text-xl font-bold">Silver</p>
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>
        </main>

        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    </div>
  );
}
