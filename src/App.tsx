// @ts-nocheck
import { useEffect, useRef, useState } from "react";

import { Coins, Zap, TrendingUp, RotateCcw, Trophy, Star, Crown, Save, User } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

function App() {
  const [playerName, setPlayerName] = useState('');
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [tempName, setTempName] = useState('');
  const [coins, setCoins] = useState(0);
  const [perClick, setPerClick] = useState(1);
  const [perSecond, setPerSecond] = useState(0);
  const [totalClicks, setTotalClicks] = useState(0);
  const [autoClickerActive, setAutoClickerActive] = useState(false);
  const [autoClickerUnlocked, setAutoClickerUnlocked] = useState(false);
  const [level, setLevel] = useState(1);
  const [prestigeBonus, setPrestigeBonus] = useState(0);
  const [totalResets, setTotalResets] = useState(0);
  const [godPowersUnlocked, setGodPowersUnlocked] = useState(false);

  const autoClickerRef=useRef(null);

   const [upgrades, setUpgrades] = useState({
    clickPower: { level: 0, cost: 10, power: 1, emoji: '🖱️', name: 'Tıklama Gücü' },
    goldenCursor: { level: 0, cost: 500, power: 5, emoji: '✨', name: 'Altın İmleç' },
    multiplier: { level: 0, cost: 10000, power: 10, emoji: '💫', name: 'Çarpan Gücü' },
    diamondClick: { level: 0, cost: 50000, power: 50, emoji: '💎', name: 'Elmas Tıklama' },
    godHand: { level: 0, cost: 250000, power: 250, emoji: '👑', name: 'Tanrı Eli' },
    cosmicTouch: { level: 0, cost: 1000000, power: 1000, emoji: '🌌', name: 'Kozmik Dokunuş' },
    infinityClick: { level: 0, cost: 5000000, power: 5000, emoji: '♾️', name: 'Sonsuz Tık' },
    autoClicker: { level: 0, cost: 50, cps: 1, emoji: '🤖', name: 'Otomatik Tıklayıcı' },
    megaMine: { level: 0, cost: 200, cps: 5, emoji: '⛏️', name: 'Mega Maden' },
    factory: { level: 0, cost: 1000, cps: 20, emoji: '🏭', name: 'Coin Fabrikası' },
    robot: { level: 0, cost: 5000, cps: 100, emoji: '🦾', name: 'Robotik İşçi' },
    spaceMine: { level: 0, cost: 25000, cps: 500, emoji: '🚀', name: 'Uzay Madeni' },
    timeMachine: { level: 0, cost: 100000, cps: 2000, emoji: '⏰', name: 'Zaman Makinesi' },
    quantumLab: { level: 0, cost: 500000, cps: 10000, emoji: '⚛️', name: 'Kuantum Laboratuvarı' },
    alienTech: { level: 0, cost: 2500000, cps: 50000, emoji: '👽', name: 'Uzaylı Teknolojisi' },
    blackHole: { level: 0, cost: 10000000, cps: 200000, emoji: '🕳️', name: 'Kara Delik Jeneratörü' },
    multiverseMine: { level: 0, cost: 50000000, cps: 1000000, emoji: '🌀', name: 'Çoklu Evren Madeni' },
    godFactory: { level: 0, cost: 250000000, cps: 5000000, emoji: '🏛️', name: 'Tanrı Fabrikası' },
    bigBang: { level: 0, cost: 1000000000, cps: 25000000, emoji: '💥', name: 'Big Bang Reaktörü' },
    infinityEngine: { level: 0, cost: 10000000000, cps: 100000000, emoji: '🔮', name: 'Sonsuzluk Motoru' },
  });

    const [godPowers, setGodPowers] = useState({
    zeus: { level: 0, cost: 1000000000, multiplier: 2, emoji: '⚡', name: 'Zeus\'un Yıldırımı', description: 'Tüm tıklama gücünü 2x artırır' },
    poseidon: { level: 0, cost: 5000000000, multiplier: 3, emoji: '🌊', name: 'Poseidon\'un Dalgası', description: 'Pasif geliri 3x artırır' },
    apollo: { level: 0, cost: 10000000000, bonus: 500000000, emoji: '☀️', name: 'Apollo\'nun Işığı', description: 'Saniyede +500M coin üretir' },
    athena: { level: 0, cost: 25000000000, multiplier: 5, emoji: '🦉', name: 'Athena\'nın Bilgeliği', description: 'Tüm yükseltmelerin gücünü 5x artırır' },
    hades: { level: 0, cost: 50000000000, bonus: 2000000000, emoji: '💀', name: 'Hades\'in Karanlığı', description: 'Saniyede +2B coin üretir' },
    chronos: { level: 0, cost: 100000000000, multiplier: 10, emoji: '⏳', name: 'Chronos\'un Zamanı', description: 'Tüm geliri 10x artırır' },
  });

   useEffect(() => {
    const savedName = window.localStorage.getItem('clickerPlayerName');
    if (savedName) {
      setPlayerName(savedName);
      loadGame(savedName);
      setIsGameStarted(true);
    }
  }, []);

   useEffect(() => {
    if (isGameStarted && playerName) {
      const saveInterval = setInterval(() => {
        saveGame();
      }, 5000);
      return () => clearInterval(saveInterval);
    }
  }, [isGameStarted, playerName, coins, perClick, perSecond, totalClicks, level, prestigeBonus, totalResets, upgrades, godPowers, godPowersUnlocked, autoClickerUnlocked]);

   const saveGame = () => {
    if (!playerName) return;
    
    const gameState = {
      playerName,
      coins,
      perClick,
      perSecond,
      totalClicks,
      level,
      prestigeBonus,
      totalResets,
      upgrades,
      godPowers,
      godPowersUnlocked,
      autoClickerUnlocked,
      savedAt: new Date().toISOString()
    };
    
    window.localStorage.setItem(`clickerGame_${playerName}`, JSON.stringify(gameState));
    window.localStorage.setItem('clickerPlayerName', playerName);
  };

  const loadGame = (name) => {
    const savedGame = window.localStorage.getItem(`clickerGame_${name}`);
    if (savedGame) {
      const gameState = JSON.parse(savedGame);
      setCoins(gameState.coins || 0);
      setPerClick(gameState.perClick || 1);
      setPerSecond(gameState.perSecond || 0);
      setTotalClicks(gameState.totalClicks || 0);
      setLevel(gameState.level || 1);
      setPrestigeBonus(gameState.prestigeBonus || 0);
      setTotalResets(gameState.totalResets || 0);
      setUpgrades(gameState.upgrades || upgrades);
      setGodPowers(gameState.godPowers || godPowers);
      setGodPowersUnlocked(gameState.godPowersUnlocked || false);
      setAutoClickerUnlocked(gameState.autoClickerUnlocked || false);
    }
  };

  const startGame = () => {
    if (tempName.trim().length < 3) {
      alert('Oyuncu adı en az 3 karakter olmalıdır!');
      triggerHaptic('heavy');
      return;
    }
    setPlayerName(tempName.trim());
    loadGame(tempName.trim());
    setIsGameStarted(true);
    triggerHaptic('medium');
  };

  const getLevelRequirement = (lvl) => {
    return Math.floor(100 * Math.pow(1.5, lvl - 1));
  };

  const currentLevelReq = getLevelRequirement(level);
  const levelProgress = (coins / currentLevelReq) * 100;

  const getPrestigeBonus = (lvl) => {
    if (lvl >= 1000) return 1.0;
    if (lvl >= 100) return 0.1;
    if (lvl >= 10) return 0.01;
    if (lvl >= 1) return 0.001;
    return 0;
  };

  const getGodMultipliers = () => {
    let clickMult = 1;
    let passiveMult = 1;
    let bonusPerSecond = 0;

    if (godPowers.zeus.level > 0) {
      clickMult *= Math.pow(godPowers.zeus.multiplier, godPowers.zeus.level);
    }
    if (godPowers.poseidon.level > 0) {
      passiveMult *= Math.pow(godPowers.poseidon.multiplier, godPowers.poseidon.level);
    }
    if (godPowers.apollo.level > 0) {
      bonusPerSecond += godPowers.apollo.bonus * godPowers.apollo.level;
    }
    if (godPowers.athena.level > 0) {
      clickMult *= Math.pow(godPowers.athena.multiplier, godPowers.athena.level);
      passiveMult *= Math.pow(godPowers.athena.multiplier, godPowers.athena.level);
    }
    if (godPowers.hades.level > 0) {
      bonusPerSecond += godPowers.hades.bonus * godPowers.hades.level;
    }
    if (godPowers.chronos.level > 0) {
      const chronosMult = Math.pow(godPowers.chronos.multiplier, godPowers.chronos.level);
      clickMult *= chronosMult;
      passiveMult *= chronosMult;
    }

    return { clickMult, passiveMult, bonusPerSecond };
  };

  const { clickMult, passiveMult, bonusPerSecond } = getGodMultipliers();
  const effectivePerClick = perClick * clickMult;
  const effectivePerSecond = (perSecond * passiveMult) + bonusPerSecond + prestigeBonus;

    useEffect(() => {
    if (upgrades.godFactory.level > 0 && !godPowersUnlocked) {
      setGodPowersUnlocked(true);
    }
  }, [upgrades.godFactory.level, godPowersUnlocked]);

  useEffect(() => {
    if (effectivePerSecond > 0) {
      const interval = setInterval(() => {
        setCoins(c => c + effectivePerSecond);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [effectivePerSecond]);

  useEffect(() => {
    if (prestigeBonus > 0 && coins === 0 && level === 1) {
      const startBonus = prestigeBonus * 10;
      setCoins(startBonus);
    }
  }, []);

  useEffect(() => {
    if (coins >= currentLevelReq) {
      setLevel(level + 1);
      triggerHaptic('heavy');
    }
  }, [coins, currentLevelReq, level]);

  useEffect(() => {
    if (coins >= 1000 && !autoClickerUnlocked) {
      setAutoClickerUnlocked(true);
    }
  }, [coins, autoClickerUnlocked]);

  useEffect(() => {
    if (autoClickerActive) {
      autoClickerRef.current = setInterval(() => {
        setCoins(c => c + effectivePerClick);
        setTotalClicks(t => t + 1);
      }, 100);
    } else {
      if (autoClickerRef.current) {
        clearInterval(autoClickerRef.current);
        autoClickerRef.current = null;
      }
    }

    return () => {
      if (autoClickerRef.current) {
        clearInterval(autoClickerRef.current);
      }
    };
  }, [autoClickerActive, effectivePerClick]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Space' && autoClickerUnlocked && isGameStarted) {
        e.preventDefault();
        setAutoClickerActive(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [autoClickerUnlocked, isGameStarted]);

  // Haptic feedback function
  const triggerHaptic = (intensity = 'medium') => {
    // Check if device supports haptic feedback
    if (navigator.vibrate) {
      // Vibration API for Android and some browsers
      const patterns = {
        light: 10,
        medium: 20,
        heavy: 30
      };
      navigator.vibrate(patterns[intensity] || 20);
    }
    
    // Haptic Engine for iOS (Safari 13+)
    if (window.Taptic && window.Taptic.impact) {
      window.Taptic.impact({
        style: intensity === 'light' ? 'light' : intensity === 'heavy' ? 'heavy' : 'medium'
      });
    }
    
    // Alternative method for iOS
    if (typeof window !== 'undefined' && 'ontouchstart' in window) {
      try {
        // Try to trigger haptic through touch events
        const event = new TouchEvent('touchstart', { bubbles: true });
        document.body.dispatchEvent(event);
      } catch (e) {
        // Fallback - vibration API
      }
    }
  };

  const handleClick = () => {
    setCoins(coins + effectivePerClick);
    setTotalClicks(totalClicks + 1);
    triggerHaptic('medium');
  };

  const buyUpgrade = (type) => {
    const upgrade = upgrades[type];
    if (coins >= upgrade.cost) {
      setCoins(coins - upgrade.cost);
      
      const newUpgrades = { ...upgrades };
      newUpgrades[type] = {
        ...upgrade,
        level: upgrade.level + 1,
        cost: Math.floor(upgrade.cost * 1.5)
      };
      setUpgrades(newUpgrades);

      if (upgrade.power) {
        setPerClick(perClick + upgrade.power);
      }
      if (upgrade.cps) {
        setPerSecond(perSecond + upgrade.cps);
      }
      
      triggerHaptic('light');
    }
  };

  const buyGodPower = (type) => {
    const power = godPowers[type];
    if (coins >= power.cost) {
      setCoins(coins - power.cost);
      
      const newGodPowers = { ...godPowers };
      newGodPowers[type] = {
        ...power,
        level: power.level + 1,
        cost: Math.floor(power.cost * 2)
      };
      setGodPowers(newGodPowers);
      
      triggerHaptic('heavy');
    }
  };

  const resetGame = () => {
    if (level < 10) {
      alert('En az 10. seviyeye ulaşmalısın!');
      return;
    }


    const newBonus = getPrestigeBonus(level);
    setPrestigeBonus(prestigeBonus + newBonus);
    setTotalResets(totalResets + 1);
    
    setCoins(0);
    setPerClick(1);
    setPerSecond(0);
    setTotalClicks(0);
    setAutoClickerActive(false);
    setAutoClickerUnlocked(false);
    setLevel(1);
    setGodPowersUnlocked(false);
    
    setUpgrades({
      clickPower: { level: 0, cost: 10, power: 1, emoji: '🖱️', name: 'Tıklama Gücü' },
      goldenCursor: { level: 0, cost: 500, power: 5, emoji: '✨', name: 'Altın İmleç' },
      multiplier: { level: 0, cost: 10000, power: 10, emoji: '💫', name: 'Çarpan Gücü' },
      diamondClick: { level: 0, cost: 50000, power: 50, emoji: '💎', name: 'Elmas Tıklama' },
      godHand: { level: 0, cost: 250000, power: 250, emoji: '👑', name: 'Tanrı Eli' },
      cosmicTouch: { level: 0, cost: 1000000, power: 1000, emoji: '🌌', name: 'Kozmik Dokunuş' },
      infinityClick: { level: 0, cost: 5000000, power: 5000, emoji: '♾️', name: 'Sonsuz Tık' },
      autoClicker: { level: 0, cost: 50, cps: 1, emoji: '🤖', name: 'Otomatik Tıklayıcı' },
      megaMine: { level: 0, cost: 200, cps: 5, emoji: '⛏️', name: 'Mega Maden' },
      factory: { level: 0, cost: 1000, cps: 20, emoji: '🏭', name: 'Coin Fabrikası' },
      robot: { level: 0, cost: 5000, cps: 100, emoji: '🦾', name: 'Robotik İşçi' },
      spaceMine: { level: 0, cost: 25000, cps: 500, emoji: '🚀', name: 'Uzay Madeni' },
      timeMachine: { level: 0, cost: 100000, cps: 2000, emoji: '⏰', name: 'Zaman Makinesi' },
      quantumLab: { level: 0, cost: 500000, cps: 10000, emoji: '⚛️', name: 'Kuantum Laboratuvarı' },
      alienTech: { level: 0, cost: 2500000, cps: 50000, emoji: '👽', name: 'Uzaylı Teknolojisi' },
      blackHole: { level: 0, cost: 10000000, cps: 200000, emoji: '🕳️', name: 'Kara Delik Jeneratörü' },
      multiverseMine: { level: 0, cost: 50000000, cps: 1000000, emoji: '🌀', name: 'Çoklu Evren Madeni' },
      godFactory: { level: 0, cost: 250000000, cps: 5000000, emoji: '🏛️', name: 'Tanrı Fabrikası' },
      bigBang: { level: 0, cost: 1000000000, cps: 25000000, emoji: '💥', name: 'Big Bang Reaktörü' },
      infinityEngine: { level: 0, cost: 10000000000, cps: 100000000, emoji: '🔮', name: 'Sonsuzluk Motoru' },
    });
  };

  const toggleAutoClicker = () => {
    if (autoClickerUnlocked) {
      setAutoClickerActive(!autoClickerActive);
      triggerHaptic('medium');
    }
  };

  const formatNumber = (num) => {
    if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
    if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
    if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
    if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
    return num.toFixed(0);
  };

  const clickUpgrades = ['clickPower', 'goldenCursor', 'multiplier', 'diamondClick', 'godHand', 'cosmicTouch', 'infinityClick'];
  const idleUpgrades = ['autoClicker', 'megaMine', 'factory', 'robot', 'spaceMine', 'timeMachine', 'quantumLab', 'alienTech', 'blackHole', 'multiverseMine', 'godFactory', 'bigBang', 'infinityEngine'];

  if (!isGameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-gradient-to-br from-slate-900/95 to-slate-800/95 border-purple-500/30 shadow-2xl">
          <CardHeader className="text-center space-y-2">
            <div className="flex justify-center mb-4">
              <Coins className="w-20 h-20 text-yellow-400" />
            </div>
            <CardTitle className="text-4xl font-bold text-white">
              Coin Clicker
            </CardTitle>
            <CardDescription className="text-slate-300 text-lg">
              Hoş geldin! Maceraya başlamak için adını gir
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Oyuncu Adı</label>
              <Input
                type="text"
                placeholder="Adını gir..."
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && startGame()}
                className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-500"
                maxLength={20}
              />
              <p className="text-xs text-slate-400">En az 3 karakter olmalıdır</p>
            </div>
            <Button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold text-lg py-6"
            >
              <User className="w-5 h-5 mr-2" />
              Oyuna Başla
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <Coins className="w-12 h-12 text-yellow-400" />
            <h1 className="text-5xl font-bold text-white">Coin Clicker</h1>
          </div>
          <div className="flex items-center justify-center gap-2">
            <User className="w-4 h-4 text-slate-400" />
            <p className="text-slate-300 text-lg">Oyuncu: <span className="font-bold text-yellow-400">{playerName}</span></p>
            <Button
              onClick={saveGame}
              variant="outline"
              size="sm"
              className="ml-4 border-green-500/50 text-green-400 hover:bg-green-500/20"
            >
              <Save className="w-4 h-4 mr-1" />
              Manuel Kaydet
            </Button>
          </div>
          <p className="text-slate-400 text-sm">Otomatik kayıt: Her 5 saniyede bir</p>
        </div>

        {/* God Powers Unlock Notification */}
        {godPowersUnlocked && (
          <Alert className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 border-yellow-500/50 shadow-lg">
            <Crown className="h-5 w-5 text-yellow-400" />
            <AlertDescription className="text-yellow-200 font-bold text-lg">
              🎉 Tanrıların Gücü Kilidi Açıldı! Artık tanrıların bereketinden yararlanabilirsin!
            </AlertDescription>
          </Alert>
        )}

        {/* Level & Prestige Info */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-purple-500/30 shadow-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-yellow-400">
                <Trophy className="w-5 h-5" />
                Level
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-bold text-white">{level}</span>
                  <Badge variant="outline" className="text-slate-200 border-slate-400">
                    Sonraki: {formatNumber(currentLevelReq)}
                  </Badge>
                </div>
                <Progress value={Math.min(levelProgress, 100)} className="h-2 bg-slate-700" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-purple-500/30 shadow-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2 text-purple-400">
                <Star className="w-5 h-5" />
                Prestige Bonusu
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                <div className="text-4xl font-bold text-purple-300">
                  +{prestigeBonus.toFixed(3)}/sn
                </div>
                <p className="text-sm text-slate-300">Toplam {totalResets} reset</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-purple-500/30 shadow-xl">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg text-cyan-400">İstatistikler</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-300">Tıklama Gücü:</span>
                  <span className="text-white font-bold">{formatNumber(effectivePerClick)}/tık</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Pasif Gelir:</span>
                  <span className="text-white font-bold">{formatNumber(effectivePerSecond)}/sn</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-300">Toplam Tık:</span>
                  <span className="text-white font-bold">{formatNumber(totalClicks)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Auto Clicker Unlock Notification */}
        {autoClickerUnlocked && !godPowersUnlocked && (
          <Alert className="bg-green-900/30 border-green-500/50">
            <Zap className="h-4 w-4 text-green-400" />
            <AlertDescription className="text-green-200 font-semibold">
              🎉 Otomatik Tıklayıcı Açıldı! <kbd className="ml-2 bg-green-800/50 px-2 py-1 rounded text-xs">Space</kbd> tuşu ile aktif/pasif
            </AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Click Area */}
          <div className="space-y-4">
            <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-purple-500/30 shadow-xl">
              <CardHeader>
                <CardTitle className="text-center text-5xl font-bold text-yellow-400">
                  {formatNumber(coins)}
                </CardTitle>
                <CardDescription className="text-center text-xl text-slate-200">Coins</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  onClick={handleClick}
                  size="lg"
                  className="w-full h-32 text-4xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg"
                >
                  💰 TIKLA!
                </Button>

                {autoClickerUnlocked && (
                  <Button
                    onClick={toggleAutoClicker}
                    size="lg"
                    variant={autoClickerActive ? "destructive" : "default"}
                    className="w-full text-white font-semibold"
                  >
                    {autoClickerActive ? '⏸️ Otomatik Tıklamayı Durdur' : '▶️ Otomatik Tıklamayı Başlat'}
                    <kbd className="ml-2 bg-black/30 px-2 py-1 rounded text-xs">Space</kbd>
                  </Button>
                )}

                {level >= 10 && (
                  <Button
                    onClick={resetGame}
                    variant="outline"
                    className="w-full border-purple-400/50 hover:bg-purple-500/20 text-purple-200 hover:text-white font-semibold"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Oyunu Sıfırla (+{getPrestigeBonus(level).toFixed(3)}/sn bonus)
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Click Upgrades */}
            <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-purple-500/30 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-yellow-400">
                  <Zap className="w-5 h-5" />
                  Tıklama Yükseltmeleri
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 max-h-[500px] overflow-y-auto">
                {clickUpgrades.map(type => {
                  const upgrade = upgrades[type];
                  return (
                    <div key={type} className="flex items-center justify-between p-3 bg-slate-800/70 rounded-lg border border-slate-600/50 hover:bg-slate-700/70 transition-colors">
                      <div>
                        <div className="font-semibold text-white text-base">
                          {upgrade.emoji} {upgrade.name}
                        </div>
                        <div className="text-xs text-slate-300">
                          Lv.{upgrade.level} | +{formatNumber(upgrade.power)}/tık
                        </div>
                      </div>
                      <Button
                        onClick={() => buyUpgrade(type)}
                        disabled={coins < upgrade.cost}
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold disabled:bg-slate-700 disabled:text-slate-500"
                      >
                        {formatNumber(upgrade.cost)} 💰
                      </Button>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Tabs */}
          <Tabs defaultValue="upgrades" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-slate-800/50">
              <TabsTrigger value="upgrades" className="text-white data-[state=active]:bg-slate-700">
                <TrendingUp className="w-4 h-4 mr-2" />
                Yükseltmeler
              </TabsTrigger>
              <TabsTrigger 
                value="godpowers" 
                className="text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-yellow-600 data-[state=active]:to-orange-600"
                disabled={!godPowersUnlocked}
              >
                <Crown className="w-4 h-4 mr-2" />
                Tanrıların Gücü
                {!godPowersUnlocked && <span className="ml-2 text-xs">🔒</span>}
              </TabsTrigger>
            </TabsList>

            <TabsContent value="upgrades" className="mt-4">
              <Card className="bg-gradient-to-br from-slate-900/90 to-slate-800/90 border-purple-500/30 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-cyan-400">
                    <TrendingUp className="w-5 h-5" />
                    Otomatik Gelir Yükseltmeleri
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 max-h-[700px] overflow-y-auto">
                  {idleUpgrades.map(type => {
                    const upgrade = upgrades[type];
                    return (
                      <div key={type} className="flex items-center justify-between p-3 bg-slate-800/70 rounded-lg border border-slate-600/50 hover:bg-slate-700/70 transition-colors">
                        <div>
                          <div className="font-semibold text-white text-base">
                            {upgrade.emoji} {upgrade.name}
                          </div>
                          <div className="text-xs text-slate-300">
                            Seviye {upgrade.level} | +{formatNumber(upgrade.cps)}/saniye
                          </div>
                        </div>
                        <Button
                          onClick={() => buyUpgrade(type)}
                          disabled={coins < upgrade.cost}
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold disabled:bg-slate-700 disabled:text-slate-500"
                        >
                          {formatNumber(upgrade.cost)} 💰
                        </Button>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="godpowers" className="mt-4">
              <Card className="bg-gradient-to-br from-amber-950/90 to-orange-950/90 border-yellow-500/50 shadow-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-yellow-300">
                    <Crown className="w-6 h-6" />
                    Tanrıların Gücü
                  </CardTitle>
                  <CardDescription className="text-amber-200">
                    Eski tanrıların gücünü kullan ve imparatorluğunu büyüt! Bu güçler reset sonrasında kaybolmaz.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 max-h-[700px] overflow-y-auto">
                  {Object.entries(godPowers).map(([key, power]) => (
                    <div 
                      key={key} 
                      className="p-4 bg-gradient-to-r from-slate-900/80 to-slate-800/80 rounded-lg border-2 border-yellow-600/30 hover:border-yellow-500/50 transition-all shadow-lg"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-3xl">{power.emoji}</span>
                            <div>
                              <div className="font-bold text-yellow-300 text-lg">
                                {power.name}
                              </div>
                              <Badge variant="outline" className="text-xs text-amber-300 border-amber-500/50">
                                Level {power.level}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-sm text-slate-300 mb-2">
                            {power.description}
                          </p>
                          {power.level > 0 && (
                            <div className="text-xs text-green-400 font-semibold">
                              ✓ Aktif: {power.multiplier ? `${Math.pow(power.multiplier, power.level).toFixed(1)}x çarpan` : `+${formatNumber(power.bonus * power.level)}/sn`}
                            </div>
                          )}
                        </div>
                        <Button
                          onClick={() => buyGodPower(key)}
                          disabled={coins < power.cost}
                          size="sm"
                          className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-bold disabled:bg-slate-700 disabled:text-slate-500 whitespace-nowrap"
                        >
                          {formatNumber(power.cost)} 💰
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );

}

export default App
