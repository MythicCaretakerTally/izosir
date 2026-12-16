// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import {CoinFlip} from './strategy-coin-flip/coinFlip.js';

const strategy = new CoinFlip();

console.log(CoinFlip.NAME, strategy.latestAdvice);
